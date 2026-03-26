exports.Cartpage=class Cartpage{

    constructor(page){

        this.page=page 
        //this.Phones='#itemc';
        this.Item='//*[@id="tbodyid"]/div[1]/div/div/h4/a'
        this.AddCart='//*[@id="tbodyid"]/div[2]/div/a'
    }

    async AddToCart(){
        //await this.page.locator(this.Phones).click();
        await this.page.locator(this.Item).click();
        await this.page.locator(this.AddCart).click();
        

    }
}