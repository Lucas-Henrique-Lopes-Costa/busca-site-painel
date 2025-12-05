# Extensão Chrome - Busca de Domínios

Esta extensão transforma campos `<select>` com muitas opções em campos de busca inteligentes, facilitando a seleção de domínios.

## 🎯 Problema que resolve

Quando você tem um `<select>` com centenas de opções de domínios, fica muito difícil encontrar o que precisa. Esta extensão adiciona:

- ✅ Campo de busca para filtrar os domínios
- ✅ Navegação com teclado (setas, Enter, ESC)
- ✅ Interface moderna e responsiva
- ✅ Funciona automaticamente em todos os sites

## 📦 Instalação

### Passo 1: Baixar a extensão
Clone este repositório ou baixe os arquivos da pasta `chrome-extension`.

### Passo 2: Instalar no Chrome

1. Abra o Chrome e acesse: `chrome://extensions/`

2. Ative o **Modo do desenvolvedor** (toggle no canto superior direito)

3. Clique em **"Carregar sem compactação"** (ou "Load unpacked")

4. Selecione a pasta `chrome-extension` onde estão os arquivos

5. A extensão será instalada e ativada automaticamente!

### Passo 3: Adicionar ícones (opcional)

Para aparecer um ícone bonito, crie 3 imagens PNG:

- `icon16.png` (16x16 pixels)
- `icon48.png` (48x48 pixels)  
- `icon128.png` (128x128 pixels)

E coloque na pasta `chrome-extension`.

## 🚀 Como usar

1. **Automático**: A extensão detecta automaticamente campos `<select>` com mais de 10 opções

2. **Digite para buscar**: Clique no campo e comece a digitar o nome do domínio

3. **Navegue com teclado**:
   - `↓` e `↑`: Navegar entre opções
   - `Enter`: Selecionar
   - `ESC`: Fechar o dropdown

4. **Clique na opção**: Ou simplesmente clique na opção desejada

## 🎨 Funcionalidades

- 🔍 **Busca instantânea**: Filtra enquanto você digita
- ⌨️ **Atalhos de teclado**: Navegação completa sem mouse
- 📱 **Responsivo**: Funciona bem em desktop e mobile
- 🌙 **Modo escuro**: Adapta-se ao tema do sistema
- ⚡ **Rápido**: Não afeta a performance da página
- 🎯 **Inteligente**: Detecta selects carregados dinamicamente

## 🔧 Estrutura dos arquivos

```
chrome-extension/
├── manifest.json       # Configuração da extensão
├── content.js         # Script principal que transforma os selects
├── styles.css         # Estilos do campo de busca
├── icon16.png         # Ícone pequeno (opcional)
├── icon48.png         # Ícone médio (opcional)
└── icon128.png        # Ícone grande (opcional)
```

## 🐛 Solução de problemas

### A extensão não aparece

- Verifique se o "Modo do desenvolvedor" está ativo
- Recarregue a extensão em `chrome://extensions/`

### O campo não aparece em um site específico

- Abra o Console (F12) e verifique se há erros
- Recarregue a página após instalar a extensão

### O select original ainda aparece

- A extensão esconde o select original e cria um novo
- Se ambos aparecem, pode haver conflito com CSS do site

## 🔄 Atualização

Após fazer alterações nos arquivos:

1. Acesse `chrome://extensions/`
2. Clique no ícone de recarregar (⟳) na extensão
3. Recarregue a página onde quer testar

## 🎯 Alvos específicos

A extensão prioriza:

- `<select id="softdomain">`
- `<select name="softdomain">`
- Qualquer `<select>` com mais de 10 opções

## 📝 Notas

- ✅ Funciona no Chrome, Edge, Brave e outros navegadores baseados em Chromium
- ✅ Compatível com macOS, Windows e Linux
- ✅ Preserva todos os eventos do select original (onChange, onBlur, etc.)
- ✅ Não envia dados para nenhum servidor (tudo local)

## 🤝 Contribuindo

Sinta-se livre para melhorar a extensão:

- Adicione novos recursos
- Melhore o design
- Corrija bugs
- Compartilhe com outros desenvolvedores

## 📄 Licença

Livre para uso pessoal e comercial.

---

**Desenvolvido para facilitar o trabalho com painéis de hospedagem e gerenciamento de sites.** 🚀
