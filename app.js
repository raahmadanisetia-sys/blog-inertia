const authStatus = document.querySelector('#auth-status');
const postsStatus = document.querySelector('#posts-status');
const authForms = document.querySelector('#auth-forms');
const accountPanel = document.querySelector('#account-panel');
const accountEmail = document.querySelector('#account-email');
const postsList = document.querySelector('#posts-list');
const loginForm = document.querySelector('#login-form');
const registerForm = document.querySelector('#register-form');
const createPostForm = document.querySelector('#create-post-form');
const logoutButton = document.querySelector('#logout-button');

function setStatus(element, message, state = '') {
  element.textContent = message;
  if (state) {
    element.dataset.state = state;
  } else {
    delete element.dataset.state;
  }
}

function showError(element, label, error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`${label}:`, error);
  setStatus(element, `${label}: ${message}`, 'error');
}

function setFormsDisabled(disabled) {
  for (const form of [loginForm, registerForm]) {
    for (const button of form.querySelectorAll('button[type="submit"]')) {
      button.disabled = disabled;
    }
  }
}

const config = window.BLOG_SUPABASE_CONFIG;

if (!config?.url || !config?.publishableKey) {
  setStatus(authStatus, 'Supabase belum dikonfigurasi. Login dan pendaftaran belum aktif.', 'error');
  setStatus(postsStatus, 'Supabase belum dikonfigurasi; posting belum dapat dimuat.', 'error');
  setFormsDisabled(true);
} else {
  startApp().catch((error) => {
    console.error('Failed to initialize the application:', error);
    setStatus(authStatus, `Gagal menghubungkan aplikasi: ${error.message}`, 'error');
    setStatus(postsStatus, 'Posting gagal dimuat. Coba muat ulang halaman.', 'error');
  });
}

async function startApp() {
  const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
  const supabase = createClient(config.url, config.publishableKey);
  let currentUser = null;

  function updateAccountPanel() {
    const signedIn = Boolean(currentUser);
    authForms.hidden = signedIn;
    accountPanel.hidden = !signedIn;
    accountEmail.textContent = currentUser?.email ?? '';
  }

  async function loadPosts() {
    setStatus(postsStatus, 'Memuat posting...');
    const { data, error } = await supabase
      .from('posts')
      .select('id, user_id, title, content, created_at')
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    postsList.replaceChildren();

    if (!data.length) {
      setStatus(postsStatus, 'Belum ada post. Masuk untuk menerbitkan post pertama.');
      return;
    }

    setStatus(postsStatus, `${data.length} post tersedia untuk dibaca.`);

    for (const post of data) {
      postsList.append(createPostCard(post));
    }
  }

  function createPostCard(post) {
    const article = document.createElement('article');
    article.className = 'post-card';

    const title = document.createElement('h3');
    title.textContent = post.title;

    const meta = document.createElement('p');
    meta.className = 'post-meta';
    meta.textContent = `Diterbitkan ${new Date(post.created_at).toLocaleString('id-ID')}`;

    const content = document.createElement('p');
    content.textContent = post.content;

    article.append(title, meta, content);

    if (currentUser?.id === post.user_id) {
      const actions = document.createElement('div');
      actions.className = 'post-actions';

      const editButton = document.createElement('button');
      editButton.type = 'button';
      editButton.textContent = 'Edit';
      editButton.addEventListener('click', () => {
        const existingForm = article.querySelector('.post-edit-form');
        if (existingForm) {
          existingForm.remove();
        } else {
          article.append(createEditForm(post));
        }
      });

      const deleteButton = document.createElement('button');
      deleteButton.type = 'button';
      deleteButton.textContent = 'Hapus';
      deleteButton.addEventListener('click', async () => {
        if (!window.confirm('Hapus post ini?')) {
          return;
        }

        deleteButton.disabled = true;
        try {
          const { error } = await supabase.from('posts').delete().eq('id', post.id);
          if (error) {
            throw error;
          }
          await loadPosts();
        } catch (error) {
          deleteButton.disabled = false;
          showError(postsStatus, 'Gagal menghapus post', error);
        }
      });

      actions.append(editButton, deleteButton);
      article.append(actions);
    }

    return article;
  }

  function createEditForm(post) {
    const form = document.createElement('form');
    form.className = 'post-edit-form';

    const titleField = document.createElement('div');
    titleField.className = 'field';
    const titleLabel = document.createElement('label');
    titleLabel.textContent = 'Judul';
    const titleInput = document.createElement('input');
    titleInput.value = post.title;
    titleInput.maxLength = 150;
    titleInput.required = true;
    titleLabel.append(titleInput);
    titleField.append(titleLabel);

    const contentField = document.createElement('div');
    contentField.className = 'field';
    const contentLabel = document.createElement('label');
    contentLabel.textContent = 'Isi post';
    const contentInput = document.createElement('textarea');
    contentInput.value = post.content;
    contentInput.maxLength = 10000;
    contentInput.required = true;
    contentLabel.append(contentInput);
    contentField.append(contentLabel);

    const saveButton = document.createElement('button');
    saveButton.type = 'submit';
    saveButton.textContent = 'Simpan';

    const cancelButton = document.createElement('button');
    cancelButton.type = 'button';
    cancelButton.textContent = 'Batal';
    cancelButton.addEventListener('click', () => form.remove());

    form.append(titleField, contentField, saveButton, cancelButton);
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      saveButton.disabled = true;
      try {
        const { error } = await supabase
          .from('posts')
          .update({
            title: titleInput.value.trim(),
            content: contentInput.value.trim(),
            updated_at: new Date().toISOString(),
          })
          .eq('id', post.id);

        if (error) {
          throw error;
        }
        await loadPosts();
      } catch (error) {
        saveButton.disabled = false;
        showError(postsStatus, 'Gagal memperbarui post', error);
      }
    });

    return form;
  }

  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submitButton = loginForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    setStatus(authStatus, 'Sedang masuk...');

    const formData = new FormData(loginForm);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: formData.get('email').trim(),
        password: formData.get('password'),
      });

      if (error) {
        throw error;
      }

      loginForm.reset();
      setStatus(authStatus, 'Berhasil masuk.', 'success');
    } catch (error) {
      showError(authStatus, 'Login gagal', error);
    } finally {
      submitButton.disabled = false;
    }
  });

  registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submitButton = registerForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    setStatus(authStatus, 'Sedang membuat akun...');

    const formData = new FormData(registerForm);
    try {
      const { data, error } = await supabase.auth.signUp({
        email: formData.get('email').trim(),
        password: formData.get('password'),
        options: {
          emailRedirectTo: `${window.location.origin}${window.location.pathname}`,
        },
      });

      if (error) {
        throw error;
      }

      registerForm.reset();
      if (data.session) {
        setStatus(authStatus, 'Akun berhasil dibuat dan Anda sudah masuk.', 'success');
      } else {
        setStatus(authStatus, 'Akun dibuat. Periksa email untuk mengonfirmasi pendaftaran.', 'success');
      }
    } catch (error) {
      showError(authStatus, 'Pendaftaran gagal', error);
    } finally {
      submitButton.disabled = false;
    }
  });

  createPostForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!currentUser) {
      setStatus(authStatus, 'Masuk terlebih dahulu untuk membuat post.', 'error');
      return;
    }

    const submitButton = createPostForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    const formData = new FormData(createPostForm);
    try {
      const { error } = await supabase.from('posts').insert({
        user_id: currentUser.id,
        title: formData.get('title').trim(),
        content: formData.get('content').trim(),
      });

      if (error) {
        throw error;
      }

      createPostForm.reset();
      setStatus(authStatus, 'Post berhasil diterbitkan.', 'success');
      await loadPosts();
    } catch (error) {
      showError(authStatus, 'Gagal menerbitkan post', error);
    } finally {
      submitButton.disabled = false;
    }
  });

  logoutButton.addEventListener('click', async () => {
    logoutButton.disabled = true;
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        throw error;
      }
      setStatus(authStatus, 'Anda sudah logout.', 'success');
    } catch (error) {
      showError(authStatus, 'Logout gagal', error);
    } finally {
      logoutButton.disabled = false;
    }
  });

  supabase.auth.onAuthStateChange((_event, session) => {
    currentUser = session?.user ?? null;
    updateAccountPanel();
    window.setTimeout(() => {
      loadPosts().catch((error) => {
        showError(postsStatus, 'Posting gagal dimuat', error);
      });
    }, 0);
  });

  const { data, error } = await supabase.auth.getSession();
  if (error) {
    throw error;
  }

  currentUser = data.session?.user ?? null;
  updateAccountPanel();
  await loadPosts();
}
