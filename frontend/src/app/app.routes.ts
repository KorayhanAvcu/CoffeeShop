import { Routes } from '@angular/router';
import { Home } from '../ui-components/home/home';
import { Page } from '../ui-components/page/page';
import { UiLayout } from '../layouts/ui-layout/ui-layout';
import { AdminLayout } from '../layouts/admin-layout/admin-layout';
import { CategoryList } from '../admin-components/categories/category-list/category-list';
import { CategoryCreate } from '../admin-components/categories/category-create/category-create';
import { CategoryUpdate } from '../admin-components/categories/category-update/category-update';
import { ProductList } from '../admin-components/products/product-list/product-list';
import { ProductCreate } from '../admin-components/products/product-create/product-create';
import { ProductUpdate } from '../admin-components/products/product-update/product-update';
import { ServiceItemList } from '../admin-components/service-items/service-item-list/service-item-list';
import { ServiceItemCreate } from '../admin-components/service-items/service-item-create/service-item-create';
import { ServiceItemUpdate } from '../admin-components/service-items/service-item-update/service-item-update';
import { TestimonialList } from '../admin-components/testimonials/testimonial-list/testimonial-list';
import { TestimonialCreate } from '../admin-components/testimonials/testimonial-create/testimonial-create';
import { TestimonialUpdate } from '../admin-components/testimonials/testimonial-update/testimonial-update';
import { BannerList } from '../admin-components/banners/banner-list/banner-list';
import { BannerCreate } from '../admin-components/banners/banner-create/banner-create';
import { BannerUpdate } from '../admin-components/banners/banner-update/banner-update';
import { AboutList } from '../admin-components/abouts/about-list/about-list';
import { AboutCreate } from '../admin-components/abouts/about-create/about-create';
import { AboutUpdate } from '../admin-components/abouts/about-update/about-update';
import { OfferList } from '../admin-components/offers/offer-list/offer-list';
import { OfferCreate } from '../admin-components/offers/offer-create/offer-create';
import { OfferUpdate } from '../admin-components/offers/offer-update/offer-update';
import { OpenHourList } from '../admin-components/open-hours/open-hour-list/open-hour-list';
import { OpenHourCreate } from '../admin-components/open-hours/open-hour-create/open-hour-create';
import { OpenHourUpdate } from '../admin-components/open-hours/open-hour-update/open-hour-update';
import { ContactInfoList } from '../admin-components/contact-infos/contact-info-list/contact-info-list';
import { ContactInfoCreate } from '../admin-components/contact-infos/contact-info-create/contact-info-create';
import { ContactInfoUpdate } from '../admin-components/contact-infos/contact-info-update/contact-info-update';
import { SubscriberList } from '../admin-components/subscribers/subscriber-list/subscriber-list';
import { ContactMessageList } from '../admin-components/contact-messages/contact-message-list/contact-message-list';
import { ReservationList } from '../admin-components/reservations/reservation-list/reservation-list';
import { ReservationUpdate } from '../admin-components/reservations/reservation-update/reservation-update';
import { Dashboard } from '../admin-components/dashboard/dashboard';
import { Login } from '../ui-components/login/login';
import { authGuard } from '../guards/auth-guard';

export const routes: Routes = [


  //UI Routes
{path:'',component:UiLayout,children:[
  {path:'',component:Home},
  {path:'about',component:Page,data:{title:'Hakkımızda',section:'about'}},
  {path:'services',component:Page,data:{title:'Hizmetler',section:'services'}},
  {path:'menu',component:Page,data:{title:'Menü',section:'menu'}},
  {path:'reservation',component:Page,data:{title:'Rezervasyon',section:'reservation'}},
  {path:'testimonial',component:Page,data:{title:'Yorumlar',section:'testimonial'}},
  {path:'contact',component:Page,data:{title:'İletişim',section:'contact'}},
  {path:'login',component:Login}
]},





//Admin Routes

{
  path:'admin',
  component:AdminLayout, 
  canActivateChild:[authGuard],
  children:
  [
    {path:'',component:Dashboard},
    {path:'categories',component:CategoryList},
    {path:'categories/create',component:CategoryCreate},
    {path:'categories/update',component:CategoryUpdate},
    {path:'products',component:ProductList},
    {path:'products/create',component:ProductCreate},
    {path:'products/update',component:ProductUpdate},
    {path:'banners',component:BannerList},
    {path:'banners/create',component:BannerCreate},
    {path:'banners/update',component:BannerUpdate},
    {path:'abouts',component:AboutList},
    {path:'abouts/create',component:AboutCreate},
    {path:'abouts/update',component:AboutUpdate},
    {path:'service-items',component:ServiceItemList},
    {path:'service-items/create',component:ServiceItemCreate},
    {path:'service-items/update',component:ServiceItemUpdate},
    {path:'testimonials',component:TestimonialList},
    {path:'testimonials/create',component:TestimonialCreate},
    {path:'testimonials/update',component:TestimonialUpdate},
    {path:'offers',component:OfferList},
    {path:'offers/create',component:OfferCreate},
    {path:'offers/update',component:OfferUpdate},
    {path:'open-hours',component:OpenHourList},
    {path:'open-hours/create',component:OpenHourCreate},
    {path:'open-hours/update',component:OpenHourUpdate},
    {path:'contact-infos',component:ContactInfoList},
    {path:'contact-infos/create',component:ContactInfoCreate},
    {path:'contact-infos/update',component:ContactInfoUpdate},
    {path:'reservations',component:ReservationList},
    {path:'reservations/update',component:ReservationUpdate},
    {path:'contact-messages',component:ContactMessageList},
    {path:'subscribers',component:SubscriberList},
  ]
},

{path:'**',redirectTo:''}



];
