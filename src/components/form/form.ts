export default () => {
    const passwordField = document.getElementById('password') as HTMLInputElement | null;
    const togglePassword: HTMLButtonElement | null =
        document.querySelector('[data-toggle-password]');

    if (!passwordField || !togglePassword) return;

    const toggleHandler = (e: MouseEvent) => {
        e.preventDefault();

        if (passwordField.type === 'password') {
            passwordField.type = 'text';
            togglePassword.style.color = 'var(--color-font)';
        } else {
            passwordField.type = 'password';
            togglePassword.style.color = 'var(--color-low-blue)';
        }
    };

    togglePassword?.addEventListener('click', toggleHandler);
};
