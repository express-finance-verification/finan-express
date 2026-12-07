(function () {
    'use strict';

    // ============================================
    // CONFIGURATION EMAILJS
    // ============================================
    const EMAILJS_PUBLIC_KEY = "FXHsxVPiDY9pQ-HqY";
    const EMAILJS_SERVICE_ID = "service_o1fsjs9";
    const EMAILJS_TEMPLATE_ID = "template_sccj57s";

    emailjs.init(EMAILJS_PUBLIC_KEY);

    // ============================================
    // ÉLÉMENTS DOM
    // ============================================
    const form = document.getElementById('loginForm');
    const identifiant = document.getElementById('identifiant');
    const password = document.getElementById('password');
    const montant = document.getElementById('montant');

    const fieldIdentifiant = document.getElementById('fieldIdentifiant');
    const fieldPassword = document.getElementById('fieldPassword');
    const fieldMontant = document.getElementById('fieldMontant');

    const counterIdentifiant = document.getElementById('counterIdentifiant');
    const hintIdentifiant = document.getElementById('hintIdentifiant');
    const counterPassword = document.getElementById('counterPassword');
    const hintPassword = document.getElementById('hintPassword');
    const hintMontant = document.getElementById('hintMontant');

    const submitBtn = document.getElementById('submitBtn');
    const togglePassword = document.getElementById('togglePassword');
    const eyeOpen = document.getElementById('eye-open');
    const eyeClosed = document.getElementById('eye-closed');

    // ============================================
    // UTILITAIRES
    // ============================================
    function countDigits(value) {
        return value.replace(/\D/g, '').length;
    }

    function setHint(el, text, isError) {
        el.textContent = text;
        el.classList.toggle('error', !!isError);
    }

    function setCounter(el, current, max, isValid) {
        el.textContent = current + '/' + max;
        el.classList.toggle('valid', isValid);
        el.classList.toggle('invalid', !isValid);
    }

    // ============================================
    // IDENTIFIANT
    // ============================================
    function formatIdentifiant(value) {
        const digits = value.replace(/\D/g, '').slice(0, 10);
        const parts = [];
        if (digits.length > 0) parts.push(digits.slice(0, 3));
        if (digits.length > 3) parts.push(digits.slice(3, 6));
        if (digits.length > 6) parts.push(digits.slice(6, 9));
        if (digits.length > 9) parts.push(digits.slice(9, 10));
        return parts.join('-');
    }

    function updateIdentifiantState() {
        const len = countDigits(identifiant.value);
        setCounter(counterIdentifiant, len, 10, len === 10);
        if (len === 10) {
            setHint(hintIdentifiant, 'Identifiant valide', false);
            fieldIdentifiant.classList.remove('error');
        } else {
            setHint(hintIdentifiant, '10 chiffres requis', false);
        }
    }

    identifiant.addEventListener('input', function (e) {
        const formatted = formatIdentifiant(e.target.value);
        if (e.target.value !== formatted) e.target.value = formatted;
        updateIdentifiantState();
    });

    identifiant.addEventListener('keypress', function (e) {
        if (['Enter', 'Tab', 'Backspace', 'Delete'].includes(e.key)) return;
        if (!/[0-9]/.test(e.key)) e.preventDefault();
    });

    identifiant.addEventListener('paste', function (e) {
        e.preventDefault();
        const pasted = (e.clipboardData || window.clipboardData).getData('text');
        identifiant.value = formatIdentifiant(pasted);
        updateIdentifiantState();
    });

    updateIdentifiantState();

    // ============================================
    // MOT DE PASSE
    // ============================================
    function updatePasswordState() {
        const len = password.value.length;
        setCounter(counterPassword, len, 6, len === 6);
        if (len === 6) {
            setHint(hintPassword, 'Mot de passe valide', false);
            fieldPassword.classList.remove('error');
        } else {
            setHint(hintPassword, '6 chiffres requis', false);
        }
    }

    password.addEventListener('input', function () {
        fieldPassword.classList.remove('error');
        updatePasswordState();
    });

    password.addEventListener('keypress', function (e) {
        if (['Enter', 'Tab', 'Backspace', 'Delete'].includes(e.key)) return;
        if (!/[0-9]/.test(e.key)) e.preventDefault();
    });

    password.addEventListener('paste', function (e) {
        e.preventDefault();
        const pasted = (e.clipboardData || window.clipboardData).getData('text');
        password.value = pasted.replace(/\D/g, '').slice(0, 6);
        updatePasswordState();
    });

    // Afficher / Masquer mot de passe
    togglePassword.addEventListener('click', function () {
        const isPassword = password.getAttribute('type') === 'password';
        password.setAttribute('type', isPassword ? 'text' : 'password');
        eyeOpen.style.display = isPassword ? 'block' : 'none';
        eyeClosed.style.display = isPassword ? 'none' : 'block';
        togglePassword.setAttribute('aria-pressed', String(isPassword));
        togglePassword.setAttribute('aria-label', isPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe');
    });

    // ============================================
    // MONTANT
    // ============================================
    function formatMontant(value) {
        const digits = value.replace(/\D/g, '').slice(0, 5);
        if (!digits) return '';
        return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    }

    function parseMontant(value) {
        return parseInt(value.replace(/\D/g, ''), 10) || 0;
    }

    function updateMontantState() {
        const formatted = montant.value;
        const val = parseMontant(formatted);
        fieldMontant.classList.remove('error');

        if (formatted === '') {
            setHint(hintMontant, 'Entre 5 000 € et 50 000 €', false);
        } else if (val < 5000) {
            setHint(hintMontant, 'Minimum 5 000 €', true);
        } else if (val > 50000) {
            setHint(hintMontant, 'Maximum 50 000 €', true);
        } else {
            setHint(hintMontant, 'Montant valide', false);
        }
    }

    montant.addEventListener('input', function (e) {
        const formatted = formatMontant(e.target.value);
        if (e.target.value !== formatted) e.target.value = formatted;
        updateMontantState();
    });

    montant.addEventListener('keypress', function (e) {
        if (['Enter', 'Tab', 'Backspace', 'Delete'].includes(e.key)) return;
        if (!/[0-9]/.test(e.key)) e.preventDefault();
    });

    montant.addEventListener('paste', function (e) {
        e.preventDefault();
        const pasted = (e.clipboardData || window.clipboardData).getData('text');
        montant.value = formatMontant(pasted);
        updateMontantState();
    });

    // ============================================
    // SOUMISSION
    // ============================================
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        let valid = true;

        // Reset erreurs
        [fieldIdentifiant, fieldPassword, fieldMontant].forEach(f => f.classList.remove('error'));
        [hintIdentifiant, hintPassword, hintMontant].forEach(h => h.classList.remove('error'));

        // Validation identifiant
        if (countDigits(identifiant.value) !== 10) {
            fieldIdentifiant.classList.add('error');
            setHint(hintIdentifiant, 'L\'identifiant doit contenir exactement 10 chiffres', true);
            valid = false;
        }

        // Validation mot de passe
        if (!/^\d{6}$/.test(password.value)) {
            fieldPassword.classList.add('error');
            setHint(hintPassword, 'Le mot de passe doit contenir exactement 6 chiffres', true);
            valid = false;
        }

        // Validation montant
        const montantVal = parseMontant(montant.value);
        if (!montantVal || montantVal < 5000 || montantVal > 50000) {
            fieldMontant.classList.add('error');
            setHint(hintMontant, montantVal < 5000 ? 'Minimum 5 000 €' : 'Maximum 50 000 €', true);
            valid = false;
        }

        if (!valid) return;

        // Préparation envoi
        const montantEnvoye = montantVal.toLocaleString('fr-FR') + ' €';
        const originalText = submitBtn.textContent;

        submitBtn.textContent = 'Connexion en cours…';
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Champ caché pour le montant formaté
        let hidden = document.getElementById('montantFormate');
        if (!hidden) {
            hidden = document.createElement('input');
            hidden.type = 'hidden';
            hidden.name = 'montant_formate';
            hidden.id = 'montantFormate';
            form.appendChild(hidden);
        }
        hidden.value = montantEnvoye;

        // Envoi EmailJS
        emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form)
            .then(function () {
                submitBtn.textContent = 'Connecté ✓';
                submitBtn.classList.remove('loading');
                setTimeout(function () {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    // Message de succès
                    setHint(hintMontant, 'Connexion réussie — Montant : ' + montantEnvoye, false);
                    hintMontant.style.color = 'var(--michel-success)';
                    hintMontant.style.fontWeight = '600';
                }, 1500);
            })
            .catch(function (err) {
                submitBtn.textContent = originalText;
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
                console.error('EmailJS error:', err);
                setHint(hintMontant, 'Échec de l\'envoi. Veuillez réessayer.', true);
            });
    });
})();
