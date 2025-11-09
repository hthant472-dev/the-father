let secretMessageTextAreaInput = document.querySelector('#secretMessageTextAreaInput')
let secretLinkGenerateButton = document.querySelector('#secretLinkGenerateButton')
let showSecretLinkBox = document.querySelector('#showSecretLinkBox')
let showMessageBox = document.querySelector('#showMessageBox')
let currentUrl = window.origin + window.location.pathname


secretLinkGenerateButton.addEventListener ('click', () => {

    let secretMessage =secretMessageTextAreaInput.value.trim()

    if (secretMessage === "") {
        alert('Please enter a secret message')
        return
    }

    let secretLink = `${currentUrl}#secret=${encodeMessage(secretMessage)}`;

    showSecretLinkBox.innerText = secretLink;
})

    function encodeMessage(message) {
        return btoa(encodeURIComponent(message))
    }

    function decodeMessage(encodedMessage) {
        return decodeURIComponent(atob(encodedMessage))
    }

// ?secret=message
let urlParams = new URLSearchParams(window.location.search)
let secretParam = urlParams.get('secret')
if (secretParam) {
    let decodedMessage = decodeMessage(secretParam)
    showMessageBox.innerText = decodedMessage;
}




