# 📖 GUIA DE FUNCIONALIDADES JQUERY - TechPC

## O que o jQuery faz neste site?

jQuery é uma biblioteca JavaScript que facilita interações no site. Aqui estão as principais funcionalidades implementadas:

---

## 1. 🎯 SISTEMA DE ABAS

**O que faz:** Permite clicar no menu para mudar entre diferentes seções

```javascript
$('.tab-link').on('click', function(e) {
    e.preventDefault();
    const tabName = $(this).data('tab');
    $('#' + tabName).addClass('active');
});
```

**Como funciona:**
- Quando você clica em "Home", "Empresa", etc.
- A seção correspondente aparece
- As outras desaparecem
- A página rola suavemente para o topo

**Exemplo de uso:**
```html
<a href="#" class="tab-link" data-tab="home">Home</a>
```

---

## 2. 🖼️ GALERIA COM ANIMAÇÃO

**O que faz:** Mostra um item de cada vez com botões para navegar

```javascript
$('.next-btn').on('click', function() {
    currentSlide++;
    showSlide(currentSlide);
});
```

**Como funciona:**
- Clique "Próximo ❯" para avançar
- Clique "❮ Anterior" para voltar
- A imagem desliza suavemente
- Volta ao início quando chega ao fim

**Características:**
- ✅ Transição suave (600ms)
- ✅ Botões com efeito visual (scale 0.95)
- ✅ Controle de limite (não passa do final)

---

## 3. ✨ ANIMAÇÕES AO SCROLL

**O que faz:** Anima os blocos quando você rola a página

```javascript
$(window).on('scroll', function() {
    if (elementBottom > viewportTop) {
        $(this).addClass('animated');
    }
});
```

**Como funciona:**
- Cada bloco começa invisível
- Quando você rola até ele, aparece com efeito fade
- Anima apenas uma vez

---

## 4. 📝 VALIDAÇÃO DE FORMULÁRIOS

**O que faz:** Verifica se o formulário está preenchido corretamente

```javascript
$('#contato-form').on('submit', function(e) {
    inputs.each(function() {
        if (!$(this).val().trim()) {
            $(this).css('border-color', '#ff6b35');
        }
    });
});
```

**Comportamento:**
- ✅ Campos obrigatórios ficam vermelhos se vazios
- ✅ Mostra "Enviando..." durante o envio
- ✅ Mostra "Enviado com Sucesso!" após 1 segundo
- ✅ Limpa o formulário automaticamente
- ✅ Volta ao normal após 3 segundos

---

## 5. 🎨 HOVER EFFECTS NOS BLOCOS

**O que faz:** Blocos mudam de aparência quando passa o mouse

```javascript
$('.bloco').on('mouseenter', function() {
    $(this).animate({
        boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)'
    }, 300);
});
```

**Efeitos:**
- 🔝 Bloco sobe levemente (CSS transform)
- 🌟 Sombra aumenta
- ⏱️ Animação suave em 300ms

---

## 6. 🔢 CONTADORES COM ANIMAÇÃO

**O que faz:** Números contam para cima quando você vê a seção de clientes

```javascript
$({ countNum: 0 }).animate({ countNum: finalValue }, {
    duration: 2000,
    step: function() {
        $(this).text(Math.floor(this.countNum) + '%');
    }
});
```

**Exemplo:**
- 500+ Clientes Atendidos (anima de 0 até 500)
- 95% Taxa de Satisfação (anima até 95%)
- Leva 2 segundos para completar

---

## 7. ⌨️ EFEITO DE DIGITAÇÃO

**O que faz:** Logo "escreve" letra por letra quando página carrega

```javascript
function typeEffect() {
    if (i < logoText.length) {
        $('.logo h1').text($('.logo h1').text() + logoText.charAt(i));
        i++;
        setTimeout(typeEffect, 100);
    }
}
typeEffect();
```

**Resultado:**
```
T i p e E f f e c t...
```

---

## 8. 🌊 RIPPLE EFFECT NOS BOTÕES

**O que faz:** Efeito de onda quando clica em botões

```javascript
document.querySelectorAll('.submit-btn').forEach(button => {
    button.addEventListener('click', createRipple);
});
```

**Animação:**
- Círculo branco que expande
- Desaparece enquanto expande
- Dura 600ms

---

## 9. 🔗 SCROLL SUAVE

**O que faz:** Quando muda de aba, desce suavemente para o topo

```javascript
$('html, body').animate({ scrollTop: 0 }, 300);
```

**Resultado:**
- Página rola para cima em 300ms
- Suave e elegante

---

## 10. 🎬 ANIMAÇÃO DO FADE IN

**O que faz:** Blocos aparecem gradualmente ao carregar

```javascript
$('.bloco').each(function(index) {
    $(this).delay(index * 100).animate({ opacity: 1 }, 500);
});
```

**Comportamento:**
- Primeiro bloco aparece
- Segundo aparece 100ms depois
- Terceiro aparece 200ms depois
- Cada um leva 500ms para aparecer completamente

---

## 📊 RESUMO DAS ANIMAÇÕES

| Funcionalidade | Tecnologia | Tempo |
|---|---|---|
| Abas | jQuery .addClass() | - |
| Galeria | jQuery .animate() | 600ms |
| Scroll | jQuery .animate() | 300ms |
| Fade In | jQuery .delay() | 500ms |
| Contadores | jQuery .animate() | 2000ms |
| Digitação | setTimeout | 100ms/letra |
| Ripple | CSS Animation | 600ms |
| Hover | CSS Transition | 300ms |

---

## 🚀 ATIVANDO NOVAS FUNCIONALIDADES

### Exemplo 1: Auto-avanço da galeria a cada 5 segundos

Descomente esta linha em `script.js`:
```javascript
// setInterval(function() {
//     currentSlide++;
//     showSlide(currentSlide);
// }, 5000);
```

Mude para:
```javascript
setInterval(function() {
    currentSlide++;
    showSlide(currentSlide);
}, 5000);  // 5 segundos
```

### Exemplo 2: Aumentar velocidade das animações

Procure por `duration:` e mude:
```javascript
duration: 2000,  // Mais lento (2 segundos)
duration: 500,   // Mais rápido (500ms)
```

### Exemplo 3: Desabilitar animações

Mude `animate()` para `css()`:
```javascript
// De:
$(this).animate({ opacity: 1 }, 500);

// Para:
$(this).css({ opacity: 1 });
```

---

## 🔍 DEBUGGING

### Ver console (erros e mensagens)
Pressione `F12` no navegador → Aba "Console"

### Verificar elemento selecionado
```javascript
console.log($('.tab-link'));  // Mostra quantos elementos
```

### Ver valor de variável
```javascript
console.log('currentSlide: ' + currentSlide);
```

### Log de sucesso
```javascript
console.log('✓ Script carregado com sucesso!');
```

---

## 📚 DOCUMENTAÇÃO DO JQUERY

**Principais métodos usados:**

| Método | Função | Exemplo |
|---|---|---|
| `.on()` | Adiciona evento | `$('.btn').on('click', fn)` |
| `.animate()` | Anima propriedade | `.animate({opacity: 1}, 500)` |
| `.delay()` | Aguarda tempo | `.delay(100)` |
| `.addClass()` | Adiciona classe | `.addClass('active')` |
| `.removeClass()` | Remove classe | `.removeClass('active')` |
| `.toggleClass()` | Alterna classe | `.toggleClass('active')` |
| `.text()` | Muda texto | `.text('Novo texto')` |
| `.css()` | Muda estilos | `.css('color', 'red')` |
| `.each()` | Itera elementos | `.each(function() {...})` |

---

## 🎓 APRENDENDO MAIS

- Documentação oficial jQuery: https://jquery.com/
- Tutoriais: https://www.w3schools.com/jquery/
- Exemplos: https://www.jqueryscript.net/

---

**Versão**: 1.0  
**Última Atualização**: 2024  
**jQuery Versão**: 3.6.0
