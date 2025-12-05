// Função para criar um campo de busca customizado para selects
function createSearchableSelect(selectElement) {
    // Verifica se já foi transformado
    if (selectElement.dataset.searchable) {
        return;
    }

    selectElement.dataset.searchable = 'true';

    // Criar container wrapper
    const wrapper = document.createElement('div');
    wrapper.className = 'searchable-select-wrapper';

    // Criar input de busca
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.className = 'searchable-select-input';
    searchInput.placeholder = 'Digite para buscar...';

    // Obter valor selecionado atual
    const selectedOption = selectElement.options[selectElement.selectedIndex];
    if (selectedOption) {
        searchInput.value = selectedOption.text;
    }

    // Criar dropdown de opções
    const dropdown = document.createElement('div');
    dropdown.className = 'searchable-select-dropdown';
    dropdown.style.display = 'none';

    // Criar lista de opções
    const optionsList = document.createElement('div');
    optionsList.className = 'searchable-select-options';

    // Clonar todas as opções
    const allOptions = Array.from(selectElement.options).map(option => ({
        value: option.value,
        text: option.text,
        selected: option.selected
    }));

    // Função para renderizar opções filtradas
    function renderOptions(filter = '') {
        optionsList.innerHTML = '';

        const filtered = allOptions.filter(option =>
            option.text.toLowerCase().includes(filter.toLowerCase())
        );

        if (filtered.length === 0) {
            const noResults = document.createElement('div');
            noResults.className = 'searchable-select-no-results';
            noResults.textContent = 'Nenhum domínio encontrado';
            optionsList.appendChild(noResults);
            return;
        }

        filtered.forEach(option => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'searchable-select-option';
            if (option.selected) {
                optionDiv.classList.add('selected');
            }
            optionDiv.textContent = option.text;
            optionDiv.dataset.value = option.value;

            optionDiv.addEventListener('click', () => {
                // Atualizar select original
                selectElement.value = option.value;

                // Disparar eventos do select original
                const changeEvent = new Event('change', { bubbles: true });
                selectElement.dispatchEvent(changeEvent);

                const blurEvent = new Event('blur', { bubbles: true });
                selectElement.dispatchEvent(blurEvent);

                // Atualizar input
                searchInput.value = option.text;

                // Fechar dropdown
                dropdown.style.display = 'none';

                // Atualizar seleção visual
                document.querySelectorAll('.searchable-select-option').forEach(opt => {
                    opt.classList.remove('selected');
                });
                optionDiv.classList.add('selected');
            });

            optionsList.appendChild(optionDiv);
        });
    }

    // Event listeners
    searchInput.addEventListener('focus', () => {
        dropdown.style.display = 'block';
        renderOptions(searchInput.value);
    });

    searchInput.addEventListener('input', (e) => {
        dropdown.style.display = 'block';
        renderOptions(e.target.value);
    });

    // Fechar dropdown ao clicar fora
    document.addEventListener('click', (e) => {
        if (!wrapper.contains(e.target)) {
            dropdown.style.display = 'none';
        }
    });

    // Navegação com teclado
    searchInput.addEventListener('keydown', (e) => {
        const options = optionsList.querySelectorAll('.searchable-select-option');
        const currentFocus = optionsList.querySelector('.searchable-select-option.focused');
        let currentIndex = Array.from(options).indexOf(currentFocus);

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (currentIndex < options.length - 1) {
                if (currentFocus) currentFocus.classList.remove('focused');
                options[currentIndex + 1].classList.add('focused');
                options[currentIndex + 1].scrollIntoView({ block: 'nearest' });
            }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (currentIndex > 0) {
                if (currentFocus) currentFocus.classList.remove('focused');
                options[currentIndex - 1].classList.add('focused');
                options[currentIndex - 1].scrollIntoView({ block: 'nearest' });
            }
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (currentFocus) {
                currentFocus.click();
            } else if (options.length > 0) {
                options[0].click();
            }
        } else if (e.key === 'Escape') {
            dropdown.style.display = 'none';
        }
    });

    // Montar estrutura
    dropdown.appendChild(optionsList);

    // Esconder select original
    selectElement.style.display = 'none';

    // Inserir novo componente
    selectElement.parentNode.insertBefore(wrapper, selectElement);
    wrapper.appendChild(searchInput);
    wrapper.appendChild(dropdown);
    wrapper.appendChild(selectElement);
}

// Função para encontrar e transformar selects com muitas opções
function processSelects() {
    // Buscar especificamente o select com id 'softdomain' ou nome 'softdomain'
    const targetSelects = document.querySelectorAll('select#softdomain, select[name="softdomain"]');

    targetSelects.forEach(select => {
        if (!select.dataset.searchable) {
            createSearchableSelect(select);
            console.log('Select de domínios transformado com sucesso!');
        }
    });

    // Também processar outros selects com muitas opções (mais de 10)
    const allSelects = document.querySelectorAll('select:not([data-searchable])');

    allSelects.forEach(select => {
        if (select.options.length > 10 && !select.dataset.searchable) {
            createSearchableSelect(select);
        }
    });
}

// Executar quando a página carregar
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', processSelects);
} else {
    processSelects();
}

// Observar mudanças no DOM para capturar selects carregados dinamicamente
const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.addedNodes.length) {
            processSelects();
        }
    });
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});

console.log('Extensão de Busca de Domínios carregada!');
