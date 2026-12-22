import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { ListaSecciones, Plato } from '../../models/dto/carta-menu';
import { NavigationStart, Router } from '@angular/router';
import { SlickCarouselComponent } from 'ngx-slick-carousel';

import { Subscription } from 'rxjs';
export let browserRefresh = false;

import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { PlatformLocation } from '@angular/common';
import { Menu } from 'src/app/models/dto/menu';
import { SessionService } from 'src/app/services/session.service';
import { UserService } from 'src/app/services/user.service';
import { LikedProducts } from 'src/app/models/dto/liked-products';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-dish',
  templateUrl: './dish.component.html',
  styleUrls: ['./dish.component.css']
})
export class DishComponent implements OnInit {
  subscription: any = Subscription;
  @ViewChild('slickModal') slickModal: any = SlickCarouselComponent;

  userInformation: any;

  dishes: any = Array<Plato>();
  idDish: any = 0;
  restaurant: any;
  idMenu: any = 0;
  idRestaurant: any = 0;
  likedDishes: any = Array<Plato>();

  qualityDishes: any = Array<ListaSecciones>();


  slideConfig = {
    "arrows": false
  };


  dishName: string = "";
  dishDesc: string = "";
  lenguage: string = "es";
  dishIndex: number = 0;


  filter: boolean = false;
  quality: boolean = false;




  sections: any = Array<ListaSecciones>();
  storageLikedSections: any = Array<ListaSecciones>();


  idiomaUser: any = "";
  monedaUser: any = "";
  todayDate = new Date();
  informationRouter: any = Array<any>();
  constructor(private router: Router, private modalService: NgbModal, private el: ElementRef, 
    private sessionService: SessionService, private userService: UserService, private toastr: ToastrService) {
    this.dishes = [];

    this.subscription = router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        browserRefresh = !router.navigated;
      }
    });


    if (this.router.getCurrentNavigation()?.extras.state === undefined) {
      this.router.navigate(['']);
    } else {
      console.log(this.router.getCurrentNavigation()?.extras.state)
      this.dishes = this.router.getCurrentNavigation()?.extras.state?.["dishes"];
      this.restaurant = this.router.getCurrentNavigation()?.extras.state?.["restaurant"];
      this.idDish = this.router.getCurrentNavigation()?.extras.state?.["idDish"];
      this.informationRouter = this.router.getCurrentNavigation()?.extras.state;
    }

  }


  ngOnInit(): void {    
    this.userInformation = JSON.parse(this.sessionService.getData('userInformation'));
  }

  ngAfterViewInit(): void {
    if (this.dishes.length > 0) {
      let indexPlato = this.dishes.findIndex((x: any) => x.IdPlato == this.idDish);
      this.slickModal.slickGoTo(indexPlato);
    }

    setTimeout(() => {
      var idsect = "container-images";
      // this.viewportScroller.scrollToAnchor(idsect);
      const element = this.el.nativeElement.querySelector(`#${idsect}`);
      const offset = element.offsetTop;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }, 100)
  }

  goBackMenu() {
    this.router.navigateByUrl('/menu/' + this.informationRouter.idRestaurant + "/" + this.informationRouter.idMenu, {
      state: {
        copyMenu: this.informationRouter.copyMenu,
        dishes: this.informationRouter.dishes,
        hasFilter: this.informationRouter.hasFilter,
        idDish: this.idDish,
        idMenu: this.informationRouter.idMenu,
        idRestaurant: this.informationRouter.idRestaurant,
        restaurant: this.informationRouter.restaurant,
        sections: this.informationRouter.sections,
        isBackMenu: true,
        menudId: this.informationRouter.menudId,
        icon: this.informationRouter.icons
      }
    });
  }

  setLike(dishElement: any) {
    if (this.userInformation !== null) {
      let data = new LikedProducts("", 0, 0, true);
      data.sndevice = this.userInformation.email;
      data.menuId = this.informationRouter.menudId;
      data.productId = dishElement.IDComercio;
      data.status = dishElement.Liked ? false : true;

      if (dishElement.Liked) {  
        dishElement.Liked = false;
      } else {
        dishElement.Liked = true;
      }

      this.userService.setLikedProducts(data).subscribe((response: boolean) => {
        if (response) {
        } else {
          this.toastr.error('Surgió un error, favor de intentar más tarde!');
        }
      });
    } else {
      this.toastr.error('Para realizar esta acción necesitas iniciar sesión.');
    }
  }

  likes(dishElement: any) {
    let idSection = 0;
    let idSections = 0;
    let idPlato = 0;


    this.storageLikedSections = JSON.parse(localStorage.getItem("storageLikedSectionsv1") || '[]');

    this.sections.forEach((sections: any) => {
      idSections = 0;
      sections.Secciones.forEach((section: any) => {
        idPlato = 0;
        section.Platos.forEach((dish: any) => {
          if (dishElement == dish) {
            let dish = this.sections[idSection].Secciones[idSections].Platos[idPlato];
            if (dish.Liked) {
              dish.Liked = false;
              let index = this.storageLikedSections[idSection].Secciones[idSections].Platos.findIndex((x: any) => x.IdPlato == dish.IdPlato);
              this.storageLikedSections[idSection].Secciones[idSections].Platos.splice(index, 1);
              localStorage.setItem("storageLikedSectionsv1", JSON.stringify(this.storageLikedSections));
            } else {
              dish.Liked = true;
              this.storageLikedSections[idSection].Secciones[idSections].Platos.push(dish);
              localStorage.setItem("storageLikedSectionsv1", JSON.stringify(this.storageLikedSections));
            }
          }
          idPlato++;
        });
        idSections++;
      });
      idSection++;
    });

  }

  getUrlImage(url: string) {
    return url.replace('https://bravum.cl/Images', 'assets/Images');
  }

  getBackgroundStyle(imageUrl: string | undefined) {
    imageUrl?.replace('https://bravum.cl/Images', 'assets/Images');
    const backgroundImage = imageUrl ? `url(${this.getUrlImage(imageUrl)})` : 'url(https://placehold.it/70x70)';
    // const backgroundImage = 'url(https://s7d1.scene7.com/is/image/mcdonalds/DC_201907_0005_BigMac_832x472:product-header-desktop?wid=830&hei=458&dpr=off)';

    const backgroundStyle = {
      'background': backgroundImage,
      'background-repeat': 'no-repeat',
      'background-size': '240px',
      'background-position': 'center center', // Centrar la imagen en el div
      'width': '240px',  // Tamaño del elemento div
      'height': '240px', // Tamaño del elemento div
      'margin': 'auto'
    };

    return backgroundStyle;
  }

  openModal(content: any) {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then((result) => {

    }, (reason) => {

    });
  }

  setIdiomaUser(value: any) {
    this.idiomaUser = value.value;
    localStorage.setItem("idiomaUser", this.idiomaUser);
  }

  setMonedaUser(value: any) {
    this.monedaUser = value.value;


    localStorage.setItem("monedaUser", this.monedaUser);
  }

  openBackDropCustomClass(content: any) {
    this.modalService.open(content, { centered: true, backdropClass: 'light-blue-backdrop', scrollable: true }).result.then((result) => {


    }, (reason) => {


    });
  }

  afterChange(e: any) {

    let indexPlato = this.dishes[e.currentSlide];
    this.idDish = indexPlato.IdPlato;


    this.dishName = this.dishes[e.currentSlide].Nombre;
    this.dishDesc = this.dishes[e.currentSlide].Descripcion;
    this.dishIndex = e.currentSlide;
  }
}
