const {expect} = require('@playwright/test');

export class Graduation{
    
     constructor(page){
        this.page = page
    }

    async visit(){
        await this.page.goto('https://qualidade.apprbs.com.br/certificacao')
    }

    async aboutUs(){
        const urlAntiga = this.page.url();
        await this.page.locator('a', { hasText: /saiba mais/i }).first().click();
        await expect(this.page).not.toHaveURL(urlAntiga);
    }
    
    async wantCertificate() {
        const buttons = this.page.locator('a', { hasText: /quero me certificar/i });

        await expect(buttons).toHaveCount(3);

        for (let i = 0; i < await buttons.count(); i++) {

            const [newPage] = await Promise.all([
                this.page.waitForEvent('popup'),
                buttons.nth(i).click()
            ]);

            await newPage.waitForLoadState();
            await expect(newPage).toHaveURL(/rubeus\.com\.br/);
            await newPage.close();
    }
}

    async otherCourses(locator){
        const urlAntiga = this.page.url();

        await this.page.locator(locator).click()
        await expect(this.page).not.toHaveURL(urlAntiga);
    }
    
    async visitFacebook() {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.locator('#iy2fe4').click()
        ]);

        await newPage.waitForLoadState();
        await expect(newPage).toHaveURL(/facebook\.com/);
        await newPage.close();
    }

    async visitInstagram() {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.locator('#il7i3x').click()
        ]);

        await newPage.waitForLoadState();
        await expect(newPage).toHaveURL(/instagram\.com/);
        await newPage.close();
    }

    async visitLinkedin() {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.locator('#i2m2tn').click()
        ]);

        await newPage.waitForLoadState();
        await expect(newPage).toHaveURL(/linkedin\.com/);
        await newPage.close();
    }

    async visitYoutube() {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.page.locator('#ifpwp7').click()
        ]);

        await newPage.waitForLoadState();
        await expect(newPage).toHaveURL(/youtube\.com/);
        await newPage.close();
    }

    async Submit(){
        await this.page.getByPlaceholder('email@exemplo.com').fill('teste@teste.com');
    }
}