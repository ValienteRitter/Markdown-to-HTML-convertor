const markdownInput = document.querySelector('#markdown-input')
const htmlOutput = document.querySelector('#html-output')
const preview = document.querySelector('#preview')



const italicRegex = /(.*?)(\*|_)(.*?)(\2)/gm
const strongRegex = /(.*?)(\*{2}|_{2})(.*?)(\2)/gm
const headerRegex = /^(#+\s)(.*)/gm
const paragraph = /[\w\W]/
const imgRegex = /!\[(.*?)]\((.*?)\)/gm
const linkRegex = /^\[(.*?)]\((.*?)\)/gm
const quoteRegex = /^> (.*?)$/gm

 
function convertMarkdown() {
    let input = markdownInput.value    
    console.log(input.replaceAll(headerRegex, '<h1>$2</h1>').replaceAll(strongRegex, '$1<strong>$3</strong>').replaceAll(italicRegex, '$1<em>$3</em>'))
    console.log(input.matchAll(headerRegex).next())
    return input.replaceAll(linkRegex, '<a href="$2">$1</a>')
                .replaceAll(imgRegex, '<img alt="$1" src="$2">')
                .replaceAll(headerRegex, '<h1>$2</h1>')
                .replaceAll(strongRegex, '$1<strong>$3</strong>')
                .replaceAll(italicRegex, '$1<em>$3</em>')
                .replaceAll(quoteRegex, '<blockquote>$1</blockquote>')
}




markdownInput.addEventListener('input', () => {
    convertMarkdown();
    htmlOutput.textContent = convertMarkdown()
    preview.innerHTML = convertMarkdown()
})








