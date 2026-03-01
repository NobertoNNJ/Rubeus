const {expect} = require('@playwright/test');

export class Certification{
    
     constructor(page){
        this.page = page
    }

    async visit(){
        await this.page.goto('https://qualidade.apprbs.com.br/site')
    }
    async visitFacebook() {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.locator('#i5aau').click()
        ]);

        await newPage.waitForLoadState();
        await expect(newPage).toHaveURL(/facebook\.com/);
        await newPage.close();
    }
    async visitInstagram() {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.locator('#i5rqa').click()
        ]);

        await newPage.waitForLoadState();
        await expect(newPage).toHaveURL(/instagram\.com/);
        await newPage.close();
    }
    async visitLinkedin() {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.locator('#iuowq').click()
        ]);

        await newPage.waitForLoadState();
        await expect(newPage).toHaveURL(/linkedin\.com/);
        await newPage.close();
    }
    async visitYoutube() {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.locator('#in0ql').click()
        ]);

        await newPage.waitForLoadState();
        await expect(newPage).toHaveURL(/youtube\.com/);
        await newPage.close();
    }
    async visitX() {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.locator('#icstg').click()
        ]);

        await newPage.waitForLoadState();
        await expect(newPage).toHaveURL(/x\.com/);
        await newPage.close();
    }
    async visitWhatsApp() {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.locator('#iks3g').click()
        ]);

        await newPage.waitForLoadState();
        await expect(newPage).toHaveURL(/whatsapp\.com/);
        await newPage.close();
    }
    async visitSupport() {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.locator('#ipkda').click()
        ]);

        await newPage.waitForLoadState();
        await expect(newPage).toHaveURL(/whatsapp\.com/);
        await newPage.close();
    }
    async visitInstitucional() {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.locator('#ilmc2').click()
        ]);

        await newPage.waitForLoadState();
        await expect(newPage).toHaveURL(/rubeus\.com/);
        await newPage.close();
    }
    async visitLibrary() {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.locator('#ier16').click()
        ]);

        await newPage.waitForLoadState();
        await expect(newPage).toHaveURL(/zendesk\.com/);
        await newPage.close();
    }
    async ourDifferences() {
        await this.page.locator('#i7qsxy').click()
        const section = this.page.getByText('CONHEÇA NOSSOS DIFERENCIAIS');
        await expect(section).toBeInViewport();
    }
    async events() {
        await this.page.locator('#iycti4').click()
        const section = this.page.getByText('PRÓXIMOS EVENTOS');
        await expect(section).toBeInViewport();
    }
    async testimonials() {
        await this.page.locator('#iv4nx6').click()
        const section = this.page.getByText('O QUE NOSSOS ALUNOS DIZEM?');
        await expect(section).toBeInViewport();
    }
    async speakToConsultant() {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.locator('#iopirr').click()
        ]);

        await newPage.waitForLoadState();
        await expect(newPage).toHaveURL(/whatsapp\.com/);
        await newPage.close();
    }
}