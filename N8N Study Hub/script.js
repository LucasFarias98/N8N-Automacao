
        // Função para trocar de seção
        function showSection(sectionId) {
            // Ocultar todas as seções
            const sections = document.querySelectorAll('section');
            sections.forEach(section => section.classList.remove('active'));

            // Atualizar navbar
            const navLinks = document.querySelectorAll('.nav-links a');
            navLinks.forEach(link => link.classList.remove('active'));

            // Ativar seção selecionada
            document.getElementById(sectionId).classList.add('active');

            // Ativar link da navbar
            event.target.classList.add('active');

            // Scroll para o topo
            window.scrollTo(0, 0);
        }

        // Função para alternar Técnico/ELI12
        function toggleVersion(version) {
            // Ocultar todos os conteúdos
            const contents = document.querySelectorAll('.content-version');
            contents.forEach(content => content.classList.remove('active'));

            // Desativar todos os botões
            const buttons = document.querySelectorAll('.toggle-btn');
            buttons.forEach(button => button.classList.remove('active'));

            // Ativar versão selecionada
            document.getElementById(version + '-content').classList.add('active');

            // Ativar botão
            event.target.classList.add('active');
        }

        // Animar cards ao fazer scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeIn 0.6s ease-in';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.card').forEach(card => {
            observer.observe(card);
        });

        // Efeito de digitação no título
        window.addEventListener('load', function() {
            console.log('%c⚡ N8N Study Hub Carregado com Sucesso!', 'color: #00ffff; font-size: 14px; text-shadow: 0 0 10px #00ffff');
        });
