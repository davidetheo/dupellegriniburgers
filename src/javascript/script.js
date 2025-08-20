$(document).ready(function () {
    // Menu mobile
    $('#mobile_btn').on('click', function () {
        $('#mobile_menu').toggleClass('active');
        $(this).find('i').toggleClass('fa-x');
    });

    const sections = $('section');
    const navItems = $('.nav-item');
    const header = $('header');

    // Header shadow ao scrollar
    $(window).on('scroll', function () {
        if ($(window).scrollTop() <= 0) {
            header.css('box-shadow', 'none');
        } else {
            header.css('box-shadow', '5px 1px 5px rgba(0, 0, 0, 0.1)');
        }
    });

    // Função para ativar item do menu
    function setActive(id) {
        navItems.removeClass('active');
        $(`.nav-item a[href="#${id}"]`).parent().addClass('active');
    }

    // IntersectionObserver para ativar menu de acordo com a seção visível
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setActive(entry.target.id);
            }
        });
    }, {
        threshold: 0.2 // % da seção visível necessária para considerar "ativa"
    });

    sections.each(function () {
        observer.observe(this);
    });

    // ===== ScrollReveal Animations =====
    ScrollReveal().reveal('#cta', { origin: 'left', duration: 1500, distance: '50%' });
    ScrollReveal().reveal('#testimonial_chef', { origin: 'left', duration: 1500, distance: '50%' });
    ScrollReveal().reveal('.feedback', { origin: 'right', duration: 1500, distance: '50%' });

    // Anima cada pergunta do FAQ individualmente
    ScrollReveal().reveal('.faq-item', { 
        origin: 'left', 
        duration: 1500, 
        distance: '50%',
        beforeReveal: function (domEl) {
            $(domEl).css('opacity', 1); // Garante que o item ficará visível após a animação
        }
    });

    ScrollReveal().reveal('.burger', { 
        origin: 'left', 
        duration: 2000, 
        distance: '50%',
        beforeReveal: function (domEl) {
            $(domEl).css('opacity', 1); // Garante que o item ficará visível após a animação
        }
    });

    // ===== FAQ Accordion =====
    $('.faq-question').on('click', function () {
        const answer = $(this).next('.faq-answer');
        const arrow = $(this).find('.arrow');

        // Fecha todas as outras respostas
        $('.faq-answer').not(answer).css('max-height', '');
        $('.faq-question').not(this).find('.arrow').css('transform', 'rotate(0deg)');

        // Alterna a resposta clicada
        if (answer.css('max-height') !== '0px' && answer.css('max-height') !== 'none') {
            answer.css('max-height', '');
            arrow.css('transform', 'rotate(0deg)');
        } else {
            answer.css('max-height', answer.prop('scrollHeight') + 'px');
            arrow.css('transform', 'rotate(180deg)');
        }
    });
});