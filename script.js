$(document).ready(function() {
    
    // ===== FUNCIONALIDADE DE ABAS =====
    let currentTab = 'home';

    $('.tab-link').on('click', function(e) {
        e.preventDefault();
        
        const tabName = $(this).data('tab');
        
        // Remove ativo de todas as abas e adiciona à selecionada
        $('.tab-link').removeClass('active');
        $(this).addClass('active');
        
        // Esconde todas as seções de conteúdo
        $('.tab-content').removeClass('active');
        
        // Mostra a seção selecionada
        $('#' + tabName).addClass('active');
        
        currentTab = tabName;
        
        // Scroll suave para o topo
        $('html, body').animate({ scrollTop: 0 }, 300);
    });

    // Define a aba ativa inicial
    $('.tab-link[data-tab="home"]').addClass('active');

    // ===== GALERIA COM ANIMAÇÃO =====
    let currentSlide = 0;
    const totalSlides = $('.galeria-item').length;

    // Função para mostrar slide
    function showSlide(n) {
        if (n >= totalSlides) {
            currentSlide = 0;
        } else if (n < 0) {
            currentSlide = totalSlides - 1;
        }

        const slideOffset = -currentSlide * 100;
        
        $('.galeria').animate({
            marginLeft: slideOffset + '%'
        }, 600, 'swing');
    }

    // Botão Próximo
    $('.next-btn').on('click', function() {
        currentSlide++;
        showSlide(currentSlide);
        
        // Efeito visual do botão
        $(this).css('transform', 'scale(0.95)');
        setTimeout(() => {
            $(this).css('transform', 'scale(1)');
        }, 100);
    });

    // Botão Anterior
    $('.prev-btn').on('click', function() {
        currentSlide--;
        showSlide(currentSlide);
        
        // Efeito visual do botão
        $(this).css('transform', 'scale(0.95)');
        setTimeout(() => {
            $(this).css('transform', 'scale(1)');
        }, 100);
    });

    // Auto-avanço da galeria a cada 5 segundos (opcional)
    // setInterval(function() {
    //     currentSlide++;
    //     showSlide(currentSlide);
    // }, 5000);

    // ===== ANIMAÇÕES AO SCROLL DOS BLOCOS =====
    $(window).on('scroll', function() {
        $('.bloco').each(function() {
            const elementTop = $(this).offset().top;
            const elementBottom = elementTop + $(this).outerHeight();
            const viewportTop = $(window).scrollTop();
            const viewportBottom = viewportTop + $(window).height();

            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                if (!$(this).hasClass('animated')) {
                    $(this).addClass('animated');
                    $(this).animate({
                        opacity: 1
                    }, 600);
                }
            }
        });
    });

    // ===== VALIDAÇÃO E ENVIO DE FORMULÁRIOS =====
    $('#curriculo-form, #contato-form').on('submit', function(e) {
        e.preventDefault();
        
        const form = $(this);
        const inputs = form.find('input, textarea');
        let allValid = true;

        // Validação básica
        inputs.each(function() {
            if ($(this).prop('required') && $(this).val().trim() === '') {
                allValid = false;
                $(this).css('border-color', '#ff6b35');
            } else {
                $(this).css('border-color', '#ddd');
            }
        });

        if (allValid) {
            // Simula envio do formulário
            const button = form.find('.submit-btn');
            const originalText = button.text();
            
            button.prop('disabled', true);
            button.text('Enviando...');
            
            setTimeout(() => {
                button.text('Enviado com Sucesso! ✓');
                button.css('background-color', '#4CAF50');
                
                // Limpa o formulário
                form[0].reset();
                
                // Retorna ao estado original após 3 segundos
                setTimeout(() => {
                    button.prop('disabled', false);
                    button.text(originalText);
                    button.css('background-color', '#1e3c72');
                }, 3000);
            }, 1000);
        }
    });

    // ===== EFEITO DE HOVER NOS BLOCOS =====
    $('.bloco').on('mouseenter', function() {
        $(this).stop().animate({
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)'
        }, 300);
    }).on('mouseleave', function() {
        $(this).stop().animate({
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)'
        }, 300);
    });

    // ===== CONTADOR DE ESTATÍSTICAS COM ANIMAÇÃO =====
    let statsAnimated = false;

    function animateStats() {
        if (!statsAnimated) {
            $('.stat-box h3').each(function() {
                const finalValue = parseInt($(this).text());
                const isPercentage = $(this).text().includes('%');
                
                $({ countNum: 0 }).animate(
                    { countNum: finalValue },
                    {
                        duration: 2000,
                        easing: 'swing',
                        step: function() {
                            if (isPercentage) {
                                $(this).text(Math.floor(this.countNum) + '%');
                            } else {
                                $(this).text(Math.floor(this.countNum) + ($(this).text().includes('+') ? '+' : ''));
                            }
                        },
                        complete: function() {
                            if (isPercentage) {
                                $(this).text(finalValue + '%');
                            } else {
                                $(this).text(finalValue + '+');
                            }
                        }
                    }
                );
            });
            statsAnimated = true;
        }
    }

    // Anima as estatísticas quando a seção de clientes é vista
    $(window).on('scroll', function() {
        if ($('.stat-box').length > 0) {
            const statsTop = $('.stat-box').first().offset().top;
            const scrollPosition = $(window).scrollTop() + $(window).height();
            
            if (scrollPosition > statsTop && !statsAnimated) {
                animateStats();
            }
        }
    });

    // ===== SUAVIDADE NOS LINKS DO MENU =====
    $('.nav-menu a').on('click', function() {
        $(this).blur(); // Remove foco após clique
    });

    // ===== EFEITO DE DIGITAÇÃO NO LOGO (OPCIONAL) =====
    const logoText = $('.logo h1').text();
    $('.logo h1').text('');
    
    let i = 0;
    function typeEffect() {
        if (i < logoText.length) {
            $('.logo h1').text($('.logo h1').text() + logoText.charAt(i));
            i++;
            setTimeout(typeEffect, 100);
        }
    }
    typeEffect();

    // ===== ANIMAÇÃO DO FADE IN PARA BLOCOS INICIAIS =====
    $('.bloco').css('opacity', '0.8');
    $('.bloco').each(function(index) {
        $(this).delay(index * 100).animate({ opacity: 1 }, 500);
    });

    console.log('✓ Script carregado com sucesso!');
});

// ===== RIPPLE EFFECT NOS BOTÕES =====
function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    ripple.style.width = ripple.style.height = diameter + 'px';
    ripple.style.left = (event.clientX - button.offsetLeft - radius) + 'px';
    ripple.style.top = (event.clientY - button.offsetTop - radius) + 'px';
    ripple.classList.add('ripple');

    const rippleEl = button.querySelector('.ripple');
    if (rippleEl) {
        rippleEl.remove();
    }

    button.appendChild(ripple);
}

// Aplicar ripple effect aos botões
document.querySelectorAll('.submit-btn, .prev-btn, .next-btn').forEach(button => {
    button.addEventListener('click', createRipple);
});