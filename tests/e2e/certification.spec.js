const {test, expect} = require('@playwright/test');
const {Certification} = require ('../page/Certification');

let certification

test.beforeEach(({page}) => {
    certification = new Certification(page)
})

test('Deve visitar a pagina do facebook', async ({page}) => {
    await certification.visit()
    await certification.visitFacebook()
})
test('Deve visitar a pagina do instagram', async ({page}) => {
    await certification.visit()
    await certification.visitInstagram()
})
test('Deve visitar a pagina do whatsaap', async ({page}) => {
    await certification.visit()
    await certification.visitWhatsApp()
})
test('Deve visitar a pagina de suporte', async ({page}) => {
    await certification.visit()
    await certification.visitSupport()
})
test('Deve visitar a pagina do X', async ({page}) => {
    await certification.visit()
    await certification.visitX()
})
test('Deve visitar a pagina do Linkedin', async ({page}) => {
    await certification.visit()
    await certification.visitLinkedin()
})
test('Deve visitar a pagina do YouTube', async ({page}) => {
    await certification.visit()
    await certification.visitYoutube()
})
test('Deve visitar a pagina Institucional', async ({page}) => {
    await certification.visit()
    await certification.visitInstitucional()
})
test('Deve visitar a pagina Library', async ({page}) => {
    await certification.visit()
    await certification.visitLibrary()
})
test('Deve rolar a pagina até a seção "CONHEÇA NOSSOS DIFERENCIAIS"', async ({page}) => {
    await certification.visit()
    await certification.ourDifferences()
})
test('Deve rolar a pagina até a seção "PRÓXIMOS EVENTOS"', async ({page}) => {
    await certification.visit()
    await certification.events()
})
test('Deve rolar a pagina até a seção "O QUE NOSSOS ALUNOS DIZEM?"', async ({page}) => {
    await certification.visit()
    await certification.testimonials()
})
test('Deve visitar a pagina do contato dos consultores"', async ({page}) => {
    await certification.visit()
    await certification.speakToConsultant()
})