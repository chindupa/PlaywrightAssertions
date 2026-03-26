import {test,expect}from '@playwright/test'
import { SignUpPage } from './ProjectPages/SignUpPage'
import { Cartpage, CartPage } from './ProjectPages/CartPage'

test('test',async({page})=>{

    const signUP=new SignUpPage(page);
    await signUP.gotoSignUpPage();
    await signUP.SignUpDetails('Hashinc996114','test@123');
    const cart=new Cartpage(page);
    await cart.AddToCart();
    
})