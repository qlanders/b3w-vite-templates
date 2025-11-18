export default () => {
    const passwordField = document.getElementById('password') as HTMLInputElement | null;
    const togglePassword: HTMLButtonElement | null =
        document.querySelector('[data-toggle-password]');

    if (!passwordField || !togglePassword) return;

    let isPasswordVisible = false;

    const toggleHandler = (e: MouseEvent) => {
        e.preventDefault();

        isPasswordVisible = !isPasswordVisible;

        if (isPasswordVisible) {
            passwordField.type = 'text';
            togglePassword.style.color = 'var(--color-font)';
        } else {
            passwordField.type = 'password';
            togglePassword.style.removeProperty('color');
        }
    };

    togglePassword?.addEventListener('click', toggleHandler);
};
