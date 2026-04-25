document.addEventListener('DOMContentLoaded', () => {
    // تحديد العناصر الأساسية للتبديل
    const container = document.getElementById('container');
    const signUpTrigger = document.getElementById('signUpTrigger');
    const signInTrigger = document.getElementById('signInTrigger');
    const mobileSignUp = document.getElementById('mobileSignUp');
    const mobileSignIn = document.getElementById('mobileSignIn');

    // 1- وظائف التبديل بين النموذجين بانسيابية
    const showRegister = (e) => {
        e.preventDefault();
        container.classList.add('active');
        clearForms(); // تصفية الأخطاء والمحتوى عند التنقل
    };

    const showLogin = (e) => {
        e.preventDefault();
        container.classList.remove('active');
        clearForms();
    };

    // ربط الأحداث بأزرار سطح المكتب والجوال
    signUpTrigger.addEventListener('click', showRegister);
    mobileSignUp.addEventListener('click', showRegister);
    signInTrigger.addEventListener('click', showLogin);
    mobileSignIn.addEventListener('click', showLogin);


    // 2- وظيفة عرض وإخفاء كلمة المرور
    const togglePasswordIcons = document.querySelectorAll('.toggle-password');
    togglePasswordIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            // الوصول إلى حقل الإدخال المشترك مع الأيقونة
            const inputField = this.parentElement.querySelector('input');
            if (inputField.type === 'password') {
                inputField.type = 'text';
                this.classList.remove('fa-eye-slash');
                this.classList.add('fa-eye');
            } else {
                inputField.type = 'password';
                this.classList.remove('fa-eye');
                this.classList.add('fa-eye-slash');
            }
        });
    });


    // 3- منطق التحقق من صحة البيانات (Real-time Validation)
    
    // دوال مساعدة لعرض الأخطاء أو النجاح
    const showError = (input, message) => {
        const inputGroup = input.parentElement;
        inputGroup.classList.remove('success');
        inputGroup.classList.add('error');
        const errorText = inputGroup.querySelector('.error-text');
        if (message) errorText.innerText = message;
    };

    const showSuccess = (input) => {
        const inputGroup = input.parentElement;
        inputGroup.classList.remove('error');
        inputGroup.classList.add('success');
    };

    const clearForms = () => {
        document.querySelectorAll('form').forEach(form => form.reset());
        document.querySelectorAll('.input-group').forEach(group => {
            group.classList.remove('error', 'success');
        });
    };

    // دوال الفحص الأساسية
    const checkEmail = (email) => {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    };

    const checkPasswordStrength = (password) => {
        // نكتفي بـ 8 أحرف كمتطلب للتبسيط وللحفاظ على تجربة مستخدم سلسة
        return password.length >= 8;
    };

    const checkName = (name) => {
        return name.trim().length >= 2;
    };

    // --- تحقق تسجيل الدخول ---
    const loginEmail = document.getElementById('loginEmail');
    const loginPassword = document.getElementById('loginPassword');
    const loginBtn = document.getElementById('loginBtn');

    const validateLogin = () => {
        let isValid = true;
        
        if (!checkEmail(loginEmail.value)) {
            showError(loginEmail, 'الرجاء إدخال بريد إلكتروني صحيح');
            isValid = false;
        } else {
            showSuccess(loginEmail);
        }

        if (loginPassword.value.trim() === '') {
            showError(loginPassword, 'الرجاء إدخال كلمة المرور');
            isValid = false;
        } else {
            showSuccess(loginPassword);
        }

        return isValid;
    };

    // مراجعة الأخطاء لحظياً للمستخدم عند الكتابة
    [loginEmail, loginPassword].forEach(input => {
        input.addEventListener('input', () => {
            if (input.parentElement.classList.contains('error')) {
                validateLogin();
            }
        });
    });


    // --- تحقق إنشاء الحساب ---
    const regName = document.getElementById('regName');
    const regEmail = document.getElementById('regEmail');
    const regPassword = document.getElementById('regPassword');
    const regBtn = document.getElementById('regBtn');

    const validateRegister = () => {
        let isValid = true;

        if (!checkName(regName.value)) {
            showError(regName, 'يرجى إدخال اسم صحيح (حرفين على الأقل)');
            isValid = false;
        } else {
            showSuccess(regName);
        }

        if (!checkEmail(regEmail.value)) {
            showError(regEmail, 'الرجاء إدخال بريد إلكتروني صحيح');
            isValid = false;
        } else {
            showSuccess(regEmail);
        }

        if (!checkPasswordStrength(regPassword.value)) {
            showError(regPassword, 'كلمة المرور يجب أن لا تقل عن 8 أحرف');
            isValid = false;
        } else {
            showSuccess(regPassword);
        }

        return isValid;
    };

    // مراجعة الأخطاء لحظياً للمستخدم عند الكتابة
    [regName, regEmail, regPassword].forEach(input => {
        input.addEventListener('input', () => {
            if (input.parentElement.classList.contains('error')) {
                validateRegister();
            }
        });
    });


    // 4- محاكاة إرسال البيانات (Submit Handling & Loading Animation)
    
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateLogin()) {
            // محاكاة الاتصال بقاعدة البيانات
            loginBtn.classList.add('loading');
            
            setTimeout(() => {
                loginBtn.classList.remove('loading');
                alert('تم تسجيل الدخول بنجاح! مرحباً بك.');
                // هنا يمكن توجيه المستخدم لصفحة لوحة التحكم
            }, 1800);
        }
    });

    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateRegister()) {
            // محاكاة حفظ البيانات في النظام الخلفي
            regBtn.classList.add('loading');
            
            setTimeout(() => {
                regBtn.classList.remove('loading');
                alert('تم إنشاء حسابك بنجاح! 🚀');
                // تبديل تلقائي إلى شاشة تسجيل الدخول بعد النجاح
                showLogin(new Event('click'));
            }, 1800);
        }
    });

});
