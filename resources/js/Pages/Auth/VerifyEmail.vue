<script setup>
// Mengimpor fungsi Vue untuk membuat nilai yang diperbarui secara reaktif.
import { computed } from 'vue';

// Mengimpor layout dan komponen yang digunakan pada halaman verifikasi email.
import GuestLayout from '@/Layouts/GuestLayout.vue';
import PrimaryButton from '@/Components/PrimaryButton.vue';

// Mengimpor fitur Inertia untuk judul halaman, tautan, dan pengiriman formulir.
import { Head, Link, useForm } from '@inertiajs/vue3';

// Mengimpor helper untuk membuat URL berdasarkan nama rute aplikasi.
import { route } from '@/ziggy';

// Menerima status verifikasi email dari komponen induk atau server.
const props = defineProps({
    status: {
        type: String,
    },
});

// Menyiapkan formulir Inertia untuk mengirim ulang tautan verifikasi.
const form = useForm({});

// Mengirim permintaan untuk mengirim ulang email verifikasi.
const submit = () => {
    form.post(route('verification.send'));
};

// Memeriksa apakah server telah mengirim tautan verifikasi yang baru.
const verificationLinkSent = computed(() => props.status === 'verification-link-sent');
</script>

<template>
    <!-- Menggunakan layout tamu sebagai kerangka halaman. -->
    <GuestLayout>
        <!-- Mengatur judul halaman yang ditampilkan pada tab browser. -->
        <Head title="Email Verification" />

        <!-- Menampilkan petunjuk untuk memverifikasi alamat email. -->
        <div class="mb-4 text-sm text-gray-600">
            Thanks for signing up! Before getting started, could you verify your email address by clicking on the link
            we just emailed to you? If you didn't receive the email, we will gladly send you another.
        </div>

        <!-- Menampilkan konfirmasi ketika tautan verifikasi baru berhasil dikirim. -->
        <div class="mb-4 font-medium text-sm text-green-600" v-if="verificationLinkSent">
            A new verification link has been sent to the email address you provided during registration.
        </div>

        <!-- Mencegah submit bawaan browser dan menjalankan fungsi pengiriman formulir. -->
        <form @submit.prevent="submit">
            <div class="mt-4 flex items-center justify-between">
                <!-- Menonaktifkan tombol dan menampilkan status proses saat formulir dikirim. -->
                <PrimaryButton :class="{ 'opacity-25': form.processing }" :disabled="form.processing">
                    Resend Verification Email
                </PrimaryButton>

                <!-- Menyediakan tombol untuk keluar melalui rute logout. -->
                <Link
                    :href="route('logout')"
                    method="post"
                    as="button"
                    class="underline text-sm text-gray-600 hover:text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >Log Out</Link
                >
            </div>
        </form>
    </GuestLayout>
</template>
