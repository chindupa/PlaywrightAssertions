exports.SignUpPage=class SignUpPage{
    constructor(page){
        this.page=page;
        this.SignUpLink='#signin2'
        this.userName='#sign-username'
        this.Password='#sign-password'
        this.signUpButton='//*[@id="signInModal"]/div/div/div[3]/button[2]'
    }
    async gotoSignUpPage(){
        await this.page.goto('https://www.demoblaze.com/');
       
    }
    async SignUpDetails(username,password){
        
        await this.page.locator(this.SignUpLink).click();
        //await this.page.waitForSelector(SignUpLink,{state:'visible'});
        await this.page.locator(this.userName).fill(username)
        await this.page.locator(this.Password).fill(password)
        await this.page.locator(this.signUpButton).click()
        await this.page.waitForTimeout(5000);

    }
}