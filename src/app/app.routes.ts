import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Product } from './pages/product/product';
import { Ofertas } from './pages/ofertas/ofertas';
import { Noticas } from './pages/noticas/noticas';
import { NewProduct } from './pages/product/section/new-product/new-product';
import { Accesorios } from './pages/product/section/accesorios/accesorios';
import { EquipamientoGamer } from './pages/product/section/equipamiento-gamer/equipamiento-gamer';
import { Consolas } from './pages/product/section/consolas/consolas';
import { Novedades } from './pages/novedades/novedades';


export const routes: Routes = [
	{ path: "", component: Home },
	{ path: "home", component: Home },
	{ path: "about", component: About },
	{ path: "contact", component: Contact },
	{ path: "ofertas", component: Ofertas },
	{ path: "product", component: Product },
	{ path: "noticias", component: Noticas },
	{ path: "new-products", component: NewProduct },
	{ path: "novedades", component: Novedades },
	{ path: "accesorios", component: Accesorios },
	{ path: "equipamiento-gamer", component: EquipamientoGamer },
	{ path: "consolas", component: Consolas }
];
