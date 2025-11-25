document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Username validation
    if (username.trim() === '') {
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Username cannot be empty!',
            confirmButtonColor: '#007bff'
        });
        return;
    }
    
    // Password validation
    if (password.length < 8) {
        Swal.fire({
            icon: 'error',
            title: 'Password too short',
            text: 'Password must be at least 8 characters long!',
            confirmButtonColor: '#007bff'
        });
        return;
    }
    
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasSymbol = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
    
    if (!hasLetter || !hasSymbol) {
        Swal.fire({
            icon: 'error',
            title: 'Weak password',
            text: 'Password must contain at least 1 letter and 1 symbol!',
            confirmButtonColor: '#007bff'
        });
        return;
    }
    
    // If all validations pass
    Swal.fire({
        icon: 'success',
        title: 'Login Successful!',
        text: 'Welcome back!',
        confirmButtonColor: '#007bff',
        timer: 2000,
        showConfirmButton: true
    });
});