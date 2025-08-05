const markdownInput = document.querySelector('#markdown-input')
const htmlOutput = document.querySelector('#html-output')
const preview = document.querySelector('#preview')



const italicRegex = /(.*?)(\*|_)(.*?)(\2)/gm
const strongRegex = /(.*?)(\*{2}|_{2})(.*?)(\2)/gm
const headerRegex = /^(#+\s)(.*)/gm
const imgRegex = /!\[(.*?)]\((.*?)\)/gm
// const linkRegex = /^\[(.*?)]\((.*?)\)/gm
const linkRegex = /(?<!!)\[(.*?)]\((.*?)\)/gm
const quoteRegex = /^> (.*?)$/gm

 
function convertMarkdown() {
    let input = markdownInput.value

    return input.replaceAll(linkRegex, '<a href="$2">$1</a>')
                .replaceAll(imgRegex, '<img alt="$1" src="$2">')
                .replaceAll(headerRegex, (match, hashes, text) => {
                    const level = hashes.trim().length
                    return `<h${level}>${text}</h${level}>`
                })
                .replaceAll(strongRegex, '$1<strong>$3</strong>')
                .replaceAll(italicRegex, '$1<em>$3</em>')
                .replaceAll(quoteRegex, '<blockquote>$1</blockquote>')
}




markdownInput.addEventListener('input', () => {
    let converted = convertMarkdown();
    htmlOutput.textContent = converted
    preview.innerHTML = converted
})






