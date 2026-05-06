# 🎨 GUIA DE CUSTOMIZAÇÃO - TechPC

## Personalize seu site facilmente!

### 1. MUDANDO AS CORES

Abra `estilo.css` e procure por estas cores principais:

```css
/* Cores Primárias - Procure por estas linhas */
#1e3c72  /* Azul Escuro - Header/Footer/Botões */
#2a5298  /* Azul Claro - Gradientes */
#ff6b35  /* Laranja - Hover/Destaques */
```

**Para mudar:**
1. Pressione `Ctrl+H` no VS Code (Find and Replace)
2. Encontre a cor: `#1e3c72`
3. Substitua por sua cor, ex: `#003d82`

### 2. MUDANDO TEXTOS

#### Nome da Empresa
Procure por `🖥️ TechPC` no `index.html` e substitua por seu nome.

#### Logo Subtítulo
Procure por `Montagem & Manutenção de Computadores` e customize.

#### Rodapé
Procure no final do `index.html`:
```html
<p>&copy; 2024 TechPC - Todos os direitos reservados. | Desenvolvido por Allan Lavorat</p>
```

### 3. ADICIONANDO IMAGENS REAIS

Substitua as imagens SVG pelas suas:

**Passo 1:** Crie uma pasta `/images/` no mesmo local dos arquivos

**Passo 2:** Coloque suas imagens lá (ex: `servico1.jpg`, `equipe.jpg`)

**Passo 3:** No `index.html`, substitua:
```html
<!-- De: -->
<img src="data:image/svg+xml,..." alt="Montagem">

<!-- Para: -->
<img src="images/montagem.jpg" alt="Montagem">
```

### 4. ALTERANDO CONTEÚDO DAS SEÇÕES

#### Seção Home
Procure por `<!-- Home -->` e altere:
- Título H2
- Texto introdutório
- Itens da galeria
- Blocos de conteúdo

#### Seção Empresa
Procure por `<!-- Empresa -->` e customize:
- Missão, Visão e Valores
- História da empresa

#### Seção Quem Somos
Altere nomes e informações dos membros da equipe

### 5. CUSTOMIZANDO A GALERIA

Para alterar items da galeria, procure por:
```html
<div class="galeria">
    <div class="galeria-item">
        <img src="..." alt="Nome">
        <p>Descrição do Serviço</p>
    </div>
</div>
```

Você pode adicionar mais items ou remover os existentes.

### 6. MODIFICANDO FONTS

No `estilo.css`, procure por:
```css
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
```

Opções de fonts populares:
- `'Arial', sans-serif`
- `'Times New Roman', serif`
- `'Courier New', monospace`
- `'Comic Sans MS', cursive`

### 7. MUDANDO TAMANHOS E ESPAÇAMENTOS

#### Tamanho do Título Principal
Procure por `.tab-content h2`:
```css
.tab-content h2 {
    font-size: 36px;  /* Mude este valor */
}
```

#### Espaçamento entre Blocos
Procure por `.content-blocks`:
```css
.content-blocks {
    gap: 25px;  /* Mude o espaço entre blocos */
}
```

### 8. ADICIONANDO NOVAS SEÇÕES/ABAS

**Passo 1:** No menu, adicione um novo link:
```html
<li><a href="#" class="tab-link" data-tab="nova-aba">Nova Aba</a></li>
```

**Passo 2:** Crie a nova seção de conteúdo:
```html
<section class="tab-content" id="nova-aba">
    <div class="container">
        <h2>Meu Novo Conteúdo</h2>
        <!-- Seu conteúdo aqui -->
    </div>
</section>
```

O jQuery automaticamente detectará e funcionará!

### 9. CONFIGURANDO FORMULÁRIOS

Os formulários já têm validação básica. Para realmente enviar:

**Opção 1: Usar Formspree** (grátis até 50 envios/mês)
1. Vá em https://formspree.io
2. Crie uma conta
3. Copie o código fornecido

**Opção 2: Usar um PHP backend**
```php
<?php
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $nome = $_POST['nome'];
    $email = $_POST['email'];
    mail('seu@email.com', 'Novo Contato', "Nome: $nome\nEmail: $email");
}
?>
```

### 10. ADICIONANDO REDES SOCIAIS

Procure no rodapé por:
```html
<h4>Redes Sociais</h4>
<ul>
    <li><a href="#">Facebook</a></li>
```

Substitua `#` pelos seus links:
```html
<li><a href="https://facebook.com/seuPerfil" target="_blank">Facebook</a></li>
<li><a href="https://instagram.com/seuPerfil" target="_blank">Instagram</a></li>
```

### 11. MUDANDO ANIMAÇÕES

No `script.js`, procure por `duration:`:
```javascript
duration: 2000,  /* Mude para 3000 para mais lento */
```

Valores em milissegundos (1000 = 1 segundo)

### 12. ADICIONANDO NOVOS BLOCOS

Para adicionar novos blocos de conteúdo:
```html
<div class="content-blocks">
    <div class="bloco">
        <img src="image.jpg" alt="Descrição">
        <h4>Título</h4>
        <p>Seu texto aqui</p>
    </div>
    <!-- Novo bloco -->
    <div class="bloco">
        <img src="nova-image.jpg" alt="Nova">
        <h4>Novo Título</h4>
        <p>Novo texto</p>
    </div>
</div>
```

### 13. HOSPEDANDO NA WEB

Opções gratuitas/baratas:

**GitHub Pages** (Grátis)
1. Crie conta no GitHub
2. Crie um repositório chamado `seu-usuario.github.io`
3. Suba seus arquivos
4. Acesse em `https://seu-usuario.github.io`

**Netlify** (Grátis)
1. Vá em https://netlify.com
2. Arraste e solte sua pasta
3. Pronto! Site online em segundos

**Hostinger/Bluehost** (Pago, ~R$10-30/mês)
1. Compre um plano
2. Faça upload via FTP
3. Aponte o domínio

### 14. MELHORANDO O SEO

Adicione tags de SEO no `<head>` do HTML:
```html
<meta name="description" content="TechPC - Montagem e Manutenção de Computadores em SP">
<meta name="keywords" content="montagem pc, manutenção computador, upgrades">
<meta name="author" content="Allan Lavorat">
```

### 15. DICAS FINAIS

✅ **Sempre faça backup** antes de grandes mudanças
✅ **Teste em dispositivos móveis** (F12 → Toggle Device Toolbar)
✅ **Use nomes de arquivo em minúsculas** (sem espaços)
✅ **Comprima suas imagens** para carregar mais rápido
✅ **Valide seu HTML** em https://validator.w3.org

---

## 📚 Recursos Úteis

- **Cores**: https://colorpicker.com
- **Fonts**: https://fonts.google.com
- **Ícones**: https://fontawesome.com
- **Validador HTML**: https://validator.w3.org
- **Responsividade**: https://responsively.app
- **Otimizar Imagens**: https://tinypng.com

---

**Precisa de ajuda?** Deixe comentários no código ou revise a documentação do jQuery!

Versão: 1.0 | Última Atualização: 2024
