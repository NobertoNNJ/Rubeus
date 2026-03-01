const {test, expect} = require('@playwright/test');
const {Graduation} = require ('../page/Graduation');

let graduation

test.beforeEach(({page}) => {
    graduation = new Graduation(page)
})

test('Deve mudar para a pagina sobre nós', async ({page}) =>{
    await graduation.visit()
    await graduation.aboutUs()
})

test('Deve abrir pagina para realizar a inscrição da certificação', async ({page}) => {
    await graduation.visit()
    await graduation.wantCertificate()
})
test('Deve visitar a pagina do facebook', async ({page}) => {
    await graduation.visit()
    await graduation.visitFacebook()
})
test('Deve visitar a pagina do instagram', async ({page}) => {
    await graduation.visit()
    await graduation.visitInstagram()
})
test('Deve visitar a pagina do linkedin', async ({page}) => {
    await graduation.visit()
    await graduation.visitLinkedin()
})
test('Deve visitar a pagina do youtube', async ({page}) => {
    await graduation.visit()
    await graduation.visitYoutube()
})