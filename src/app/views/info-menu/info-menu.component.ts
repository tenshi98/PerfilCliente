import { Component, ElementRef, HostListener, OnInit, SecurityContext, ViewChild, Renderer2, TemplateRef, Output, EventEmitter, HostBinding } from '@angular/core';
import { DragScrollComponent } from 'ngx-drag-scroll';
import { RestaurantService } from '../../services/restaurant.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { CartaMenu, ListaSecciones, Plato, Seccion } from 'src/app/models/dto/carta-menu';
import { Restaurant } from 'src/app/models/dto/restaurant';
import { Icons } from 'src/app/models/dto/icons';
import { Options } from '@angular-slider/ngx-slider';
import Swal from 'sweetalert2'
import { ViewportScroller } from '@angular/common';
import { UserService } from 'src/app/services/user.service';
import { TempUser } from 'src/app/models/dto/temp-user';
import { ToastrService } from 'ngx-toastr';
import { LikedProducts } from 'src/app/models/dto/liked-products';
import { LikedQualities } from 'src/app/models/dto/liked-qualities';
import { ListLikedQualities } from 'src/app/models/dto/list-liked-qualities';
import { SessionService } from 'src/app/services/session.service';

import { LoginRegisterComponent } from '../shared/login-register/login-register.component'; // Asegúrate de importar el componente secundario
import { OpenAIService } from 'src/app/services/AI/open-ai.service';
import { OpenApiResponse } from 'src/app/models/dto/open-api-response';
import { OpenAIImage } from 'src/app/models/dto/open-aiimage';
import { Cart, ProductsCart } from 'src/app/models/dto/cart';

interface GroupedItem {
  Nombre: string;
  Descs: { Desc: string, Valores: string[] }[];
}

@Component({
  selector: 'app-info-menu',
  templateUrl: './info-menu.component.html',
  styleUrls: ['./info-menu.component.css']
})
export class InfoMenuComponent implements OnInit {
  menu: any = Array<CartaMenu>();
  itemMenu: any = CartaMenu;
  icons: any = Array<Icons>();
  sections: any = Array<ListaSecciones>();
  idRestaurant: number = 0
  restaurant: any = new Restaurant(0, 0, 0, 0, "", "", "", "", 0, "", "", 0, "", "", 0, "", "", "", 0, 0, "");

  copyStorageSections: any = Array<ListaSecciones>();

  dishes: any = Array<Plato>();
  idMenu: number = 0;
  idDish: number = 0;
  idIcon: number = 0;
  maxDishPrice: number = 0;
  minDishPrice: number = 0;
  maxDishPriceValue: number = 0;
  didIt = false;
  loading = false;
  getLocal: boolean = false;
  cualidades: any = Array<any>();
  unidades: any = Array<any>();
  filterUnidades: any = Array<any>();
  showBooleanValue: boolean = false;
  showTextValue: boolean = false;
  showRangeValue: boolean = false;
  minValue: number = 50;
  maxValue: number = 200;

  minPriceDish: number = 0;
  maxPriceDish: any;

  IdTipoUnidadMedida: number = 0;
  IdUnidad: number = 0;

  filter: boolean = false;
  quality: boolean = false;
  cualidad: string = "";
  unidad: string = "";
  idiomaUser: any = "";
  monedaUser: any = "";
  isInvitated: boolean = false;

  cualidadPersonal: string = "";
  unidadPersonal: string = "";
  idUnidadPersonal: number = 0;
  valorPersonal: string = "";
  showBooleanValuePersonal: boolean = false;
  showTextValuePersonal: boolean = false;
  showRangeValuePersonal: boolean = false;
  minValuePersonal: number = 50;
  maxValuePersonal: number = 200;
  max = 0;
  min = 0;

  @ViewChild('closeMenu') closeAddExpenseModal: any = ElementRef;
  @ViewChild('closeModal') closeModal: any = ElementRef;
  private translateBtn: any;
  hasValues: boolean = false;
  @ViewChild('navIcon', { read: DragScrollComponent }) ds: any = DragScrollComponent;
  isfixed: boolean = false;
  idMenuChange: number = 0;
  menudId: number = 0;

  todayDate = new Date();
  public isCollapsed = true;
  @ViewChild('sliderContainer') sliderContainer: ElementRef | undefined;
  listFavDishes: any = Array<Plato>;
  listLikedQualities: any = Array<ListLikedQualities>;
  @ViewChild('miModal', { static: true }) miModal: any = TemplateRef<any>;
  @ViewChild('modalProfile') modalProfile: any = TemplateRef<any>;
  @ViewChild('modalCartas') modalCartas: any = TemplateRef<any>;
  @ViewChild('modalMasFiltros') modalMoreFiltes: any = TemplateRef<any>;

  myProfile: boolean = true;
  email: string = "";
  @ViewChild(LoginRegisterComponent) modalLogin: any = LoginRegisterComponent;
  userInformation: any;
  platosFiltradosCualidades: any;
  isInvitatedUser: boolean = false;

  precioMaximo = Number.NEGATIVE_INFINITY; // Inicializado con el valor negativo infinito
  precioMinimo = Number.POSITIVE_INFINITY;
  searchName: string = "";
  isFilter: boolean = false;
  isFilterQualities: boolean = false;
  isFilterText: boolean = false;
  isFilterPrice: boolean = false;
  isFilterLike: boolean = false;
  isFilterMore: boolean = false;
  changeMinMax: boolean = false;
  itemFilter: any = Array<any>;
  isBackMenu: boolean = false;
  informationRouter: any = Array<any>();

  menuId: number = 0;
  cartaId: number = 0;

  idiomas: Array<any> =
    [
      {
        value: "1",
        name: "Español"
      },
      {
        value: "2",
        name: "Ingles"
      },
      {
        value: "3",
        name: "Portugués"
      },
      {
        value: "4",
        name: "Francés"
      },
      {
        value: "5",
        name: "Italiano"
      },
      {
        value: "6",
        name: "Chino"
      },
      {
        value: "7",
        name: "Árabe"
      },
      {
        value: "8",
        name: " Alemán"
      }
    ];

  moneda: Array<any> =
    [
      {
        value: "1",
        name: "Dolares"
      },
      {
        value: "2",
        name: "Peso mexicano"
      },
      {
        value: "3",
        name: "Peso chileno"
      }
    ];

  @HostBinding('class.show') isShowTop: boolean = false;

  objFilters: any = Array<any>();
  objDeleteFilters: any = Array<any>();

  objCheckedMenu: any = Array<any>();
  otherFilter: any = Array<any>();
  selectedCategory: string | null = null;
  selectedItem: any = null;

  selectedNombre: string = '';
  selectedDesc: string = '';
  selectedValue: string = '';
  showSelectedDesc: boolean = true;
  descs: { Desc: string, Valores: string[] }[] = [];
  valores: string[] = [];
  moreFilter: any = Array<any>();

  isOpenChat: boolean = false;
  messagechat: string = '';
  conversation: { sender: string, message: string, type: number }[] = [];
  @ViewChild('chatContainer') chatContainer: any = ElementRef;
  showDropdownMenu: boolean = false; // Inicializar como verdadero
  idDishToGo: number = 0;
  urlImg: string = "";
  dishesIA: Array<any> = [];
  messages: any = [];
  cart: any = new Cart();

  constructor(private router: Router, private _restaurantService: RestaurantService, private activatedRoute: ActivatedRoute,
    private modalService: NgbModal, private viewportScroller: ViewportScroller,
    private renderer: Renderer2, private el: ElementRef, private userService: UserService, private toastr: ToastrService,
    private sessionService: SessionService, private route: ActivatedRoute, private openAi: OpenAIService) {

    this.idRestaurant = this.activatedRoute.snapshot.params?.['idRestaurant'];
    this.idMenu = this.activatedRoute.snapshot.params?.['idMenu'];
    this.idMenuChange = this.activatedRoute.snapshot.params?.['idMenu'];
    this.router.getCurrentNavigation(); // Esto básicamente obtiene la navegación actual, pero como estamos en ngOnInit de AppComponent, no necesitamos hacer nada con ella.



    // if (this.idRestaurant.toString() !== localStorage.getItem("idRestaurant")) {
    //   this.getLocal = false;
    //   localStorage.setItem("idRestaurant", this.idRestaurant.toString());
    // } else {
    //   this.getLocal = true;
    // }

    if (this.router.getCurrentNavigation()?.extras.state === undefined && this.idMenu == 0 && this.idRestaurant == 0) {
      this.router.navigate(['']);
    } else {
      this.restaurant = this.router.getCurrentNavigation()?.extras.state?.["restaurant"];
      this.idDish = this.router.getCurrentNavigation()?.extras.state?.["idDish"];
      this.idMenu = this.router.getCurrentNavigation()?.extras.state?.["idMenu"];
      this.isBackMenu = this.router.getCurrentNavigation()?.extras.state?.["isBackMenu"];


      this.informationRouter = this.router.getCurrentNavigation()?.extras.state;
    }
  }

  ngOnInit(): void {
    this.loading = true;

    setTimeout(() => {
      if (this.idMenu > 0 || this.idRestaurant > 0) {
        this._restaurantService.getDetailRestaurants(this.idRestaurant).subscribe((data: any) => {
          this.restaurant = data;
          this.initialConfiguration();
        });
      } else {
        this.restaurant = this.router.getCurrentNavigation()?.extras.state?.["restaurant"];
        this.initialConfiguration();
      }
    }, 600)
    this.userInformation = JSON.parse(this.sessionService.getData('userInformation'));

    window.addEventListener('scroll', () => {
      this.onWindowScroll();
    });
    this.conversation.push({ sender: 'server', message: "Bienvenido, ¿cómo te puedo ayudar?", type: 1 });

  }

  @HostListener('window:beforeunload', ['$event'])
  beforeunloadHandler(event: any) {
    this.route.queryParams.subscribe(queryParams => {
      // Access query parameters
      this.menuId = queryParams['idRestaurant'];
      this.cartaId = queryParams['idMenu'];
      // Do something with param1


      this.router.navigate(['/menu/' + this.menuId + '/' + this.cartaId], { replaceUrl: true }).then()
    });
  }

  onWindowScroll() {
    if (document.body.scrollTop > 40 || document.documentElement.scrollTop > 40) {
      this.isShowTop = true;
    } else {
      this.isShowTop = false;
    }
  }

  scrollToTop() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  }

  initialConfiguration() {
    if (this.restaurant.AvisoEnCatalogos !== "**") {
      Swal.fire({
        title: '¡Aviso!',
        text: this.restaurant.AvisoEnCatalogos,
        icon: 'warning',
        confirmButtonText: '¡De acuerdo!'
      })
    }
    if (this.isBackMenu) {
      this.sections = this.informationRouter.sections;
      this.dishes = this.informationRouter.dishes;
      this.copyStorageSections = this.informationRouter.copyMenu;
      this.restaurant = this.informationRouter.restaurant;
      this.isFilter = this.informationRouter.hasFilter;
      this.menudId = this.informationRouter.menudId;
      this.icons = this.informationRouter.icon;

      this.loading = false;
      let dishFilters: any = []
      this.dishes.forEach((dish: any) => {
        dish.descCualidades.forEach((cualidad: any) => {
          dishFilters.push(cualidad)
        });
      });

      this.setInitialOtherFilters(dishFilters);
      this.goDish(this.idDish);

    } else {
      this.getMenu();
    }

    this._restaurantService.getCualidades().subscribe((data: any) => {
      this.cualidades = data;
    });


    this._restaurantService.getUnidades().subscribe((data: any) => {
      this.unidades = data;
    });
  }

  getMenu(language: string = "es") {
    if (this.userInformation) {
      switch (this.userInformation.lenguajeType) {

        case 2:
          language = "en";
          break;
        case 3:
          language = "pt";
          break;
        case 4:
          language = "fr";
          break;
        case 5:
          language = "it";
          break;
        case 6:
          language = "zh";
          break;
        case 7:
          language = "ar";
          break;
        case 8:
          language = "de";
          break;
        default:
          language = "es";
          break;
      }
    }

    const menuId = this.idMenuChange > 0 ? this.idMenuChange : 0;

    this._restaurantService.getMenuV2(this.idRestaurant, menuId, language).subscribe({
      next: (res: any) => {
        this.menu = res;

          this.processMenu(this.menu);
          setTimeout(() => {

            this.getLikes()
          },
            800);
          this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        if (error.status === 401) {
          this.toastr.error(error.error, "Error.");
        } else if (error.status !== 200) {
          this.toastr.error(error.error, "Error.");
        }
      }
    });
  }

  processMenu(response: any) {
    if (response.length > 1) {

      response.forEach((carta: any) => {
        carta.check = true;
        this.objCheckedMenu.push(carta.idCarta)
      });

      let showModal = localStorage.getItem("modalCartas");


      if (!showModal) {

        this.modalService.open(this.modalCartas, { centered: true });
      }


    }
    let dishFilters: any = []
    let index = 0;
    let subIndex = 0;
    this.menu = response;
    this.menu[0].check = true;
    this.itemMenu = this.menu[0];
    this.menudId = this.itemMenu.idCarta;

    if (this.itemMenu.secciones) {
      this.itemMenu.secciones.forEach((section: any) => {
        this.sections.push(section);

        section.Secciones.forEach((icon: any) => {
          if (icon.TipoSeccion == 1) {
            if (icon.TipoItem != 3) {
              let icono = new Icons(0, "", "", false);

              icono.id = icon.Pos;
              icono.name = icon.NombreSeccion;
              icono.icon = icon.IconOn;

              this.icons.push(icono);
            } else {
              let subSection = this.itemMenu.secciones[index].Secciones[subIndex];
              let icono = new Icons(0, "", "", false);

              icono.id = icon.Pos;
              icono.name = subSection.NombreSeccion;
              icono.icon = subSection.IconOn;

              this.icons.push(icono);
            }
          }


          icon.Platos.forEach((dish: any) => {
            this.dishes.push(dish);
            if(dish.descCualidades !== null){
              dish.descCualidades.forEach((cualidad: any) => {
                dishFilters.push(cualidad)
              });
            }
            
          });

          subIndex++;
        });

        index++;
      });


      if (this.idMenu !== undefined) {
        this.changeMenu(this.idMenu);
        setInterval(() => {
          this.goDish(this.idDish);
        }, 800);
      }


      // if (this.filter) {
      //   this.setFilter(1);
      // }

      this.copyStorageSections = JSON.parse(JSON.stringify(this.sections));
    }

    this.getMinMaxPrice();

    if (response.length > 1) {

      const eventoSimulado = new Event('eventoPersonalizado');
      this.checkedMenus(eventoSimulado);
    }

    this.setInitialOtherFilters(dishFilters);

  }

  setInitialOtherFilters(dishFilters: any) {
    this.otherFilter = this.groupItems(dishFilters);
    if (this.otherFilter.length > 0) {
      this.selectedNombre = this.otherFilter[0].Nombre;
      this.onNombreChange();
    }
  }

  groupItems(items: any[]): GroupedItem[] {
    const grouped = items.reduce((acc, item) => {
      // Verifica si el item tiene las propiedades necesarias
      if (!item.Nombre || !item.Desc || !item.Valor) {
        return acc;
      }

      // Verifica si el grupo ya existe
      let group = acc.find((g: any) => g.Nombre === item.Nombre);
      if (!group) {
        group = { Nombre: item.Nombre, Descs: [] };
        acc.push(group);
      }

      // Verifica si la descripción ya existe dentro del grupo
      let descGroup = group.Descs.find((d: any) => d.Desc === item.Desc);
      if (!descGroup) {
        descGroup = { Desc: item.Desc, Valores: [] };
        group.Descs.push(descGroup);
      }

      // Agrega el valor al grupo de descripción
      descGroup.Valores.push(item.Valor);

      return acc;
    }, [] as GroupedItem[]);

    // Ordenar los valores de cada descripción
    grouped.forEach((group: any) => {
      group.Descs.forEach((descGroup: any) => {
        let valores = descGroup.Valores;
        if (parseInt(valores[0])) {
          valores = valores.map(Number).sort((a: any, b: any) => a - b);
          // Eliminar duplicados
          valores = valores.filter((num: any, index: any) => valores.indexOf(num) === index);
          descGroup.Valores = valores;
        } else {
          valores = valores.filter((letra: any, index: any) => valores.indexOf(letra) === index);
          descGroup.Valores = valores;
        }

      });
    });

    return grouped;
  }

  onNombreChange(): void {
    this.showSelectedDesc = true;
    const selectedGroup = this.otherFilter.find((group: any) => group.Nombre === this.selectedNombre);
    this.descs = selectedGroup ? selectedGroup.Descs : [];

    this.selectedDesc = this.descs[0].Desc;
    this.onDescChange();

    if (this.descs[0].Desc == 'No') {
      this.showSelectedDesc = false;
    }

  }

  onDescChange(): void {
    const selectedDescGroup = this.descs.find(desc => desc.Desc === this.selectedDesc);
    this.valores = selectedDescGroup ? selectedDescGroup.Valores : [];
    this.selectedValue = this.valores[0];
  }

  addMoreFilter() {
    const valueFilter = {
      cualidad: "",
      unidad: "",
      valor: ""
    };

    valueFilter.cualidad = this.selectedNombre;
    valueFilter.valor = this.selectedValue;

    if (this.selectedDesc == 'No') {
      valueFilter.unidad = '-';
    } else {
      valueFilter.unidad = this.selectedDesc;
    }

    this.moreFilter.push(valueFilter);
    this.isFilterMore = true;
    this.saveFilters(1, 3);
  }
  deleteMoreFilter(index: number) {
    this.moreFilter.splice(index, 1);

    if (this.moreFilter.length == 0) {
      this.isFilterMore = false;
    }
  }

  getMinMaxPrice() {

    for (const elemento of this.dishes) {
      if (elemento.ControlaInventario !== 3) {
        const precio = elemento.Precio;
        if (precio > this.precioMaximo) {
          this.precioMaximo = precio;
        }
        if (precio < this.precioMinimo) {
          this.precioMinimo = precio;
        }
      } else {

      }
    }
  }

  changeMenu(id: number) {
    let index = 0;
    let subIndex = 0;
    this.itemMenu = [];
    this.icons = [];
    this.sections = [];
    this.dishes = [];
    this.idMenu = id;
    this.setCheckedMenu();


    this.itemMenu = this.menu.filter((x: any) => x.idCarta == id)[0];
    this.itemMenu.check = true;
    this.itemMenu.secciones.forEach((section: any) => {
      this.sections.push(section);


      section.Secciones.forEach((icon: any) => {
        if (icon.TipoSeccion == 1) {
          if (icon.TipoItem != 3) {
            let icono = new Icons(0, "", "", false);


            icono.id = section.numSecc;
            icono.name = icon.NombreSeccion;
            icono.icon = icon.IconOn;


            this.icons.push(icono);
          } else {
            let counter = this.itemMenu.secciones[index].Secciones.length;


            let subSection = this.itemMenu.secciones[index].Secciones[subIndex];
            let icono = new Icons(0, "", "", false);


            icono.id = section.numSecc;
            icono.name = subSection.NombreSeccion;
            icono.icon = subSection.IconOn;


            this.icons.push(icono);
          }
        }




        icon.Platos.forEach((dish: any) => {
          this.dishes.push(dish);
        });


        subIndex++;
      });


      index++;
    });
    this.getLikes();
  }

  setMenu(id: number, op: number = 0) {
    let index = this.objCheckedMenu.findIndex((x: any) => x == id);
    if (index !== -1) {
      this.objCheckedMenu.splice(index, 1);
    } else {
      this.objCheckedMenu.push(id);
    }

    if (op !== 0) {
      const eventoSimulado = new Event('eventoPersonalizado');

      this.checkedMenus(eventoSimulado);
    }
  }
  checkedMenus(event: Event) {
    event.stopPropagation();
    this.loading = true;
    let index = 0;
    let subIndex = 0;
    this.itemMenu = [];
    this.icons = [];
    this.sections = [];
    this.dishes = [];
    this.setCheckedMenu();


    this.objCheckedMenu.forEach((carta: any) => {
      this.idMenu = carta;
      this.itemMenu = this.menu.filter((x: any) => x.idCarta == carta)[0];
      this.itemMenu.check = true;
      this.itemMenu.secciones.forEach((section: any) => {
        this.sections.push(section);


        section.Secciones.forEach((icon: any) => {
          if (icon.TipoSeccion == 1) {
            if (icon.TipoItem != 3) {
              let icono = new Icons(0, "", "", false);


              icono.id = icon.Pos;
              icono.name = icon.NombreSeccion;
              icono.icon = icon.IconOn;


              this.icons.push(icono);
            } else {
              let counter = this.itemMenu.secciones[index].Secciones.length;


              let subSection = this.itemMenu.secciones[index].Secciones[subIndex];
              let icono = new Icons(0, "", "", false);


              icono.id = subSection.Pos;
              icono.name = subSection.NombreSeccion;
              icono.icon = subSection.IconOn;


              this.icons.push(icono);
            }
          }




          icon.Platos.forEach((dish: any) => {
            this.dishes.push(dish);
          });


          subIndex++;
        });


        index++;
      });
      this.getLikes();
    });


    this.copyStorageSections = JSON.parse(JSON.stringify(this.sections));

    this.modalService.dismissAll(this.modalCartas);
    localStorage.setItem("modalCartas", "true")
    this.loading = false;
  }
  setPriceFilter(value: any, option: number) {

    this.changeMinMax = true;
    switch (option) {
      case 1:
        this.minPriceDish = value.value;
        break;
      case 2:
        this.maxPriceDish = value.value;
    }
  }

  saveFilters(op: number, value: number) {
    if (op == 1) {
      this.objFilters.push(value);

      switch (value) {
        case 1:

          this.isFilterLike = true;
          break;
        case 2:
          this.isFilterQualities = true;
          break;
      }
    } else {
      let index = this.objFilters.findIndex((x: any) => x = value);
      this.objFilters.splice(index, 1);
      this.objDeleteFilters.push(value);

      switch (value) {
        case 0:
          this.isFilterText = false;
          break;
        case 1:

          this.isFilterLike = false;
          break;
        case 2:
          this.isFilterQualities = false;
          break;
        case 3:
          this.isFilterPrice = false;
          this.changeMinMax = false;
          break
        case 4:
          this.isFilterMore = false;
          this.moreFilter = [];
          break;
      }

    }

  }

  appyFilters() {
    if (this.objDeleteFilters.length > 0) {
      this.objDeleteFilters.forEach((element: number) => {
        this.deleteFilter(element)
      });
    }
    if (this.searchName !== "" || this.changeMinMax) {
      if (this.minPriceDish == 0 || this.minPriceDish === undefined) {
        this.minPriceDish = this.precioMinimo;
      }

      if (this.maxPriceDish == 0 || this.maxPriceDish === undefined) {
        this.maxPriceDish = this.precioMaximo;
      }
      this.setFilters(0);
    }
    this.objFilters.forEach((op: number) => {
      this.setFilters(op);
      setTimeout(() => { }, 150);
    });

    this.objFilters = [];





  }
  setFilters(op: number, bot: boolean = false, cualidades: any = [], nombres: string[] = []) {
    this.showDropdownMenu = false;
    if (this.userInformation?.email === undefined && (op == 1 || op == 2)) {

      this.toastr.error('Para aplicar estos filtros necesitas iniciar sesión.');
      this.modalLogin.showModal();
      this.isFilterQualities = false;
      this.isFilterLike = false;
    } else {
      let copySections: any = [];
      if (op == 0 || op == 1 || op == 2 || op == 3) {

        copySections = this.setSectionDishes();
      }
      switch (op) {
        case 0:
          if (this.searchName !== "" && !this.changeMinMax) {
            this.isFilterText = true;
          } else if (this.changeMinMax && this.searchName !== "") {
            this.isFilterText = true;
            this.isFilterPrice = true;
          }
          else if (this.changeMinMax) {
            this.isFilterPrice = true;
          }
          for (let i = 0; i < copySections.length; i++) {
            for (let j = 0; j < copySections[i].Secciones.length; j++) {

              for (let k = 0; k < copySections[i].Secciones[j].Platos.length; k++) {

                if (this.searchName !== "" && !this.changeMinMax) {
                  this.isFilterText = true;
                  if (copySections[i].Secciones[j].Platos[k].Nombre.toLowerCase().includes(this.searchName.toLowerCase()) || copySections[i].Secciones[j].Platos[k].Descripcion.toLowerCase().includes(this.searchName.toLowerCase())) {
                    this.searchName.toLowerCase().includes(copySections[i].Secciones[j].Platos[k].Nombre.toLowerCase())
                    this.sections[i].Secciones[j].Platos.push(copySections[i].Secciones[j].Platos[k]);
                    this.dishes.push(copySections[i].Secciones[j].Platos[k]);
                    if (this.idDishToGo == 0) {
                      this.idDishToGo = this.sections[i].Secciones[j].Pos;
                    }
                  }
                } else if (this.changeMinMax && this.searchName !== "") {
                  this.isFilterText = true;
                  this.isFilterPrice = true;
                  if (copySections[i].Secciones[j].Platos[k].Nombre.toLowerCase().includes(this.searchName.toLowerCase()) || copySections[i].Secciones[j].Platos[k].Descripcion.toLowerCase().includes(this.searchName.toLowerCase())) {
                    if (copySections[i].Secciones[j].Platos[k].Precio >= this.minPriceDish && copySections[i].Secciones[j].Platos[k].Precio <= this.maxPriceDish) {
                      this.sections[i].Secciones[j].Platos.push(copySections[i].Secciones[j].Platos[k]);
                      this.dishes.push(copySections[i].Secciones[j].Platos[k])
                      if (this.idDishToGo == 0) {
                        this.idDishToGo = this.sections[i].Secciones[j].Pos;
                      }
                    }
                  }
                }
                else if (this.changeMinMax) {
                  this.isFilterPrice = true;
                  if (copySections[i].Secciones[j].Platos[k].Precio >= this.minPriceDish && copySections[i].Secciones[j].Platos[k].Precio <= this.maxPriceDish) {
                    this.sections[i].Secciones[j].Platos.push(copySections[i].Secciones[j].Platos[k]);
                    this.dishes.push(copySections[i].Secciones[j].Platos[k])
                    if (this.idDishToGo == 0) {
                      this.idDishToGo = this.sections[i].Secciones[j].Pos;
                    }
                  }
                }
              }
            }
          }
          break;
        case 1:
          if (this.userInformation?.email !== undefined) {

            this.isFilterLike = true;
            this.userService.getLikedProducts(this.userInformation.email, this.menudId).subscribe((response: Array<number>) => {
              if (response) {
                for (let i = 0; i < copySections.length; i++) {
                  for (let j = 0; j < copySections[i].Secciones.length; j++) {

                    for (let k = 0; k < copySections[i].Secciones[j].Platos.length; k++) {

                      response.forEach((id: number) => {
                        if (copySections[i].Secciones[j].Platos[k].IDComercio == id) {
                          copySections[i].Secciones[j].Platos[k].Liked = true;
                          this.sections[i].Secciones[j].Platos.push(copySections[i].Secciones[j].Platos[k]);
                          this.dishes.push(copySections[i].Secciones[j].Platos[k])
                        }
                      });
                    }
                  }
                }
                this.loading = false;
              } else {
                this.toastr.error('No existen datos que mostrar!');
              }
            });
          } else {
            this.toastr.error('Para realizar esta acción necesitas iniciar sesión.');
          }
          break;
        case 2:
          this.listLikedQualities = [];
          if (this.userInformation?.email !== undefined) {
            this.userService.getLikedQualities(this.userInformation.email).subscribe((response: Array<ListLikedQualities>) => {
              if (response) {
                this.listLikedQualities = response;
                this.isFilterQualities = true;
                this.isFilter = true;
                // Filtrar platos que cumplen con las condiciones en todas las Secciones
                this.filtrarPlatosConCondiciones(this.listLikedQualities, copySections);
                this.modalService.dismissAll(this.miModal);
                this.modalService.dismissAll(this.modalProfile)
              } else {
                this.toastr.error('No existen datos que mostrar!');
              }
            });
          } else {
            // this.sessionService.setData("userQualities", new Array<any>);
            const userQualitiesData = this.sessionService.getData("userQualities");
            const userQualitiesArray = userQualitiesData ? JSON.parse(userQualitiesData) : new Array<any>;
            this.listLikedQualities = userQualitiesArray;
            this.filtrarPlatosConCondiciones(this.listLikedQualities, copySections);
            this.modalService.dismissAll(this.miModal);
            this.modalService.dismissAll(this.modalProfile)
          }
          break;
        case 3:

          if (!bot) {
            this.filtraPlatosCualidadesFuncionales(this.moreFilter, copySections, bot);
          } else {
            this.filtraPlatosCualidadesFuncionales(cualidades, copySections, bot);
          }
          break;
        case 4:
          this.idDishToGo = 0;
          this.sections.forEach((sections: any) => {
            sections.Secciones.forEach((section: any) => {
              section.Platos = []
            });
          });

          this.dishes = [];
          for (let i = 0; i < this.copyStorageSections.length; i++) {
            for (let j = 0; j < this.copyStorageSections[i].Secciones.length; j++) {
              for (let k = 0; k < this.copyStorageSections[i].Secciones[j].Platos.length; k++) {
                if (nombres.includes(this.copyStorageSections[i].Secciones[j].Platos[k].Nombre)) {
                  this.sections[i].Secciones[j].Platos.push(this.copyStorageSections[i].Secciones[j].Platos[k]);
                  this.dishes.push(this.copyStorageSections[i].Secciones[j].Platos[k])
                  if (this.idDishToGo == 0) {
                    this.idDishToGo = this.sections[i].Secciones[j].Pos;
                  }
                }
              }
            }
          }
          setTimeout(() => { }, 500)
          break;
      }
      // this.getLikes();
      this.loading = false;

      // debugger;
      // if (this.dishes.length == 0) {
      //   this.cleanFilter();
      //   this.isFilter = false;
      //   this.conversation.pop();
      //   this.conversation.push({ sender: 'server', message: "Lo siento, no encontré algo relacionado con tu busqueda.", type: 1 });

      // } else {

      //   this.isFilter = true;
      // }

      if (this.idDishToGo !== 0) {
        this.goSection(this.idDishToGo, 1);
      }
    }

  }

  setSectionDishes() {
    this.objDeleteFilters = [];
    this.loading = true;
    const copySections = JSON.parse(JSON.stringify(this.sections));
    this.sections.forEach((sections: any) => {
      sections.Secciones.forEach((section: any) => {
        section.Platos = []
      });
    });
    this.dishes = [];

    return copySections;
  }
  setDeleteFilter(value: number) {
    this.objDeleteFilters.push(value);
  }
  filtrarPlatosConCondiciones(condiciones: any, copySections: any) {

    for (let i = 0; i < copySections.length; i++) {
      for (let j = 0; j < copySections[i].Secciones.length; j++) {

        for (let k = 0; k < copySections[i].Secciones[j].Platos.length; k++) {

          // if (this.searchName !== "" && !this.changeMinMax) {
          //   this.isFilterText = true;
          //   if (copySections[i].Secciones[j].Platos[k].Nombre.toLowerCase().includes(this.searchName.toLowerCase())) {

          //     this.sections[i].Secciones[j].Platos.push(copySections[i].Secciones[j].Platos[k]);
          //     this.dishes.push(copySections[i].Secciones[j].Platos[k])
          //   }
          // }

          const esValido = this.cumpleCondiciones(copySections[i].Secciones[j].Platos[k], condiciones);

          if (esValido) {
            this.sections[i].Secciones[j].Platos.push(copySections[i].Secciones[j].Platos[k]);
            this.dishes.push(copySections[i].Secciones[j].Platos[k])
          }
        }
      }
    }
  }

  filtraPlatosCualidadesFuncionales(condiciones: any, copySections: any, bot: boolean = false) {
    for (let i = 0; i < copySections.length; i++) {
      for (let j = 0; j < copySections[i].Secciones.length; j++) {

        for (let k = 0; k < copySections[i].Secciones[j].Platos.length; k++) {
          const esValido = this.cumpleCondicionesMasFiltros(copySections[i].Secciones[j].Platos[k], condiciones, bot);
          console.log(esValido)
          if (esValido) {
            this.sections[i].Secciones[j].Platos.push(copySections[i].Secciones[j].Platos[k]);
            this.dishes.push(copySections[i].Secciones[j].Platos[k])
          }
        }
      }
    }
  }
  cumpleCondiciones(plato: any, condiciones: any) {
    let cumpleAlMenosUna = false;
    condiciones.forEach((condicion: any) => {
      if (plato.descCualidades) {
        const condicionPlato = plato.descCualidades.find((c: any) => c.Id === condicion.IdCualidad);

        if (condicionPlato) {
          if (condicion.min !== 0 && condicion.max !== 0) {
            const valorPlato = parseFloat(condicionPlato.Valor);

            if (!isNaN(valorPlato) && valorPlato >= condicion.min && valorPlato <= condicion.max) {
              cumpleAlMenosUna = true;
            }
          } else if (condicionPlato.Valor === condicion.Unidad) {
            cumpleAlMenosUna = true;
          }
        }
      }
    });

    return cumpleAlMenosUna;
  }

  cumpleCondicionesMasFiltros(plato: any, condiciones: any, bot: boolean = false) {
    let cumpleAlMenosUna = false;
    condiciones.forEach((condicion: any) => {
      if (!bot) {
        if (condicion.unidad == "-")
          condicion.unidad = 'No';
      }

      if (plato.descCualidades) {
        let condicionPlato: boolean = false;

        if (!bot) {
          condicionPlato = plato.descCualidades.find((c: any) => c.Nombre === condicion.cualidad && c.Desc == condicion.unidad && c.Valor == condicion.valor);
        } else {
          plato.descCualidades.forEach((element: any) => {
            const cadena1Lower = element.Nombre.toLowerCase();
            const cadena2Lower = element.Desc.toLowerCase();
            const condition = condicion.name.slice(0, condicion.name.length - 2);

            if (cadena1Lower.includes(condition) || cadena2Lower.includes(condition)) {
              if (condicion.value == 'sí' || condicion.value == 'no') {
                if (element.Valor.toLowerCase().includes(condicion.value.slice(0, condicion.value.length - 1))) {

                  condicionPlato = true;
                } else {

                  condicionPlato = false;
                }
              }

              if (!isNaN(condicion.value) && (parseFloat(element.Valor) <= parseFloat(condicion.value))) {
                condicionPlato = true;
              }
            }
          });
        }

        if (condicionPlato) {
          cumpleAlMenosUna = true;
        }
      }
    });
    return cumpleAlMenosUna;
  }

  deleteFilter(op: number) {
    switch (op) {
      case 0:
        //BORRA FILTRO DE NOMBRE
        this.searchName = "";
        this.isFilterText = false;
        this.cleanFilterItems();
        if (this.isFilterQualities) {
          this.setFilters(2);
        }
        if (this.isFilterLike) {
          this.setFilters(1);
        }
        if (this.isFilterPrice) {
          this.setFilters(0);
        }
        if (!this.isFilterQualities && !this.isFilterText && !this.isFilterPrice && !this.isFilterLike) {
          this.cleanFilter();
        }
        break;
      case 1:
        this.isFilterLike = false;
        this.cleanFilterItems();
        if (this.isFilterQualities) {
          this.setFilters(2);
        }
        if (this.isFilterText) {
          this.setFilters(0);
        }
        if (this.isFilterPrice) {
          this.setFilters(0);
        }
        if (!this.isFilterQualities && !this.isFilterText && !this.isFilterPrice && !this.isFilterLike) {
          this.cleanFilter();
        }
        break;
      case 2:
        this.isFilterQualities = false;
        this.cleanFilterItems();
        if (this.isFilterLike) {
          this.setFilters(1);
        }
        if (this.isFilterText) {
          this.setFilters(0);
        }
        if (this.isFilterPrice) {
          this.setFilters(0);
        }
        if (!this.isFilterQualities && !this.isFilterText && !this.isFilterPrice && !this.isFilterLike) {
          this.cleanFilter();
        }
        break;
      case 3:
        this.isFilterPrice = false;
        this.cleanFilterItems();
        if (this.isFilterLike) {
          this.setFilters(1);
        }
        if (this.isFilterText) {
          this.setFilters(0);
        }
        if (this.isFilterQualities) {
          this.setFilters(2);
        }
        if (!this.isFilterQualities && !this.isFilterText && !this.isFilterPrice && !this.isFilterLike) {
          this.cleanFilter();

        }
        break;
    }
  }

  cleanFilterItems() {
    this.sections.forEach((sections: any) => {
      sections.Secciones.forEach((section: any) => {
        section.Platos = []
      });
    });
    this.dishes = [];

    for (let i = 0; i < this.copyStorageSections.length; i++) {
      for (let j = 0; j < this.copyStorageSections[i].Secciones.length; j++) {
        for (let k = 0; k < this.copyStorageSections[i].Secciones[j].Platos.length; k++) {
          this.sections[i].Secciones[j].Platos.push(this.copyStorageSections[i].Secciones[j].Platos[k]);
          this.dishes.push(this.copyStorageSections[i].Secciones[j].Platos[k])
        }
      }
    }
  }

  cleanFilter() {
    this.idDishToGo = 0;
    this.loading = true;
    this.sections.forEach((sections: any) => {
      sections.Secciones.forEach((section: any) => {
        section.Platos = []
      });
    });
    this.dishes = [];
    this.searchName = "";
    this.isFilter = false;
    this.isFilterQualities = false;
    this.isFilterLike = false;
    this.isFilterText = false;
    this.isFilterPrice = false;
    this.isFilterMore = false;
    this.moreFilter = [];
    this.changeMinMax = false;
    for (let i = 0; i < this.copyStorageSections.length; i++) {
      for (let j = 0; j < this.copyStorageSections[i].Secciones.length; j++) {
        for (let k = 0; k < this.copyStorageSections[i].Secciones[j].Platos.length; k++) {
          this.sections[i].Secciones[j].Platos.push(this.copyStorageSections[i].Secciones[j].Platos[k]);
          this.dishes.push(this.copyStorageSections[i].Secciones[j].Platos[k])
        }
      }
    }

    this.loading = false;
    this.getLikes();
    this.objFilters = [];
    this.objDeleteFilters = [];


  }

  getUrlImage(url: string) {
    const imagen = url.replace('https://bravum.cl/assets/Images/', './assets/Images/');

    return imagen;
  }

  setCheckedMenu() {
    this.menu.forEach((element: any) => {
      element.check = false;
    });
  }

  @HostListener('window:scroll', ['$event']) onScroll(event: any) {
    // Get all sections that have an ID defined

    const icons = document.querySelectorAll("main[id]");
    let scrollY = window.pageYOffset + 450;

    if (window.pageYOffset < 500) {
      this.isfixed = false;
    } else {
      this.isfixed = true;
    }
    icons.forEach(current => {
      let iconId: any = current.getAttribute("id");
      let id = iconId.replace("sec-", "");
      let iconHeight: any = document.getElementById(iconId)?.offsetHeight;
      let iconTop: any = document.getElementById(iconId)?.offsetTop;
      iconTop = iconTop + 360;

      if (scrollY > iconTop && scrollY <= iconTop + iconHeight) {
        document.getElementById(id)?.classList.add("icon-text");

        // this.ds.moveRight();
        this.idIcon = id;
        this.icons[id].activated = true;
      } else {
        document.getElementById(id)?.classList.remove("icon-text");

        // this.ds.moveLeft();
        this.icons[id].activated = false;
      }
    });
  }

  noFood(idSection: number, idSections: number, idPlato: number) {
    this.sections[idSection].Secciones[idSections].Platos[idPlato].Foto = "/assets/img/no-food.png";
  }

  setLike(idSection: number, idSections: number, idPlato: number) {
    if (this.userInformation !== null) {
      let dish = this.sections[idSection].Secciones[idSections].Platos[idPlato];
      let data = new LikedProducts("", 0, 0, true);
      data.sndevice = this.userInformation.email;
      data.menuId = this.menudId;
      data.productId = dish.IDComercio;
      data.status = dish.Liked ? false : true;

      if (dish.Liked) {
        dish.Liked = false;
      } else {
        dish.Liked = true;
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

  getLikes() {
    this.loading = true;

    if (this.userInformation?.email !== undefined) {
      this.userService.getLikedProducts(this.userInformation.email, this.menudId).subscribe((response: Array<number>) => {
        if (response) {
          let index = 0;
          let subIndex = 0;
          this.sections.forEach((section: any) => {
            section.Secciones.forEach((section: any) => {
              section.Platos.forEach((dish: any) => {
                response.forEach((id: number) => {
                  if (dish.IDComercio == id) {
                    dish.Liked = true;
                  }
                });
              });
            });
          });
          this.loading = false;
        } else {
        }
      });
    } else {

    }

    this.loading = false;
  }

  detailDish(idDish: number) {

    this.router.navigateByUrl('/detail', {
      state: {
        sections: this.sections,
        dishes: this.dishes,
        copyMenu: this.copyStorageSections,
        restaurant: this.restaurant,
        hasFilter: this.isFilter,
        idDish: idDish,
        idRestaurant: this.idRestaurant,
        idMenu: this.idMenuChange,
        menudId: this.menudId,
        icons: this.icons
      }
    });
  }

  goSection(id: number, option: number) {
    setTimeout(() => {
      var idsect = "sec-" + id;
      const element = this.el.nativeElement.querySelector(`#${idsect}`);
      if (element) {
        let offset = 0;
        switch (option) {
          case 1:
            offset = element.offsetTop - 110;
            window.scrollTo({ top: offset, behavior: 'smooth' });

            break;
          case 2:
            offset = element.offsetTop - 110;
            window.scrollTo({ top: offset, behavior: 'smooth' });
            break;
        }
      }

    }, 200);
  }

  goDish(idDish: number) {
    if (!this.didIt) {
      setTimeout(() => {
        var id = "#dish-" + idDish;
        document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        let bodyRect: any;
        bodyRect = document.querySelector(id)?.getBoundingClientRect();

        let total = bodyRect?.top - 180;
        window.scrollTo({
          top: total,
          behavior: 'smooth'
        });
      }, 80);

      this.didIt = true;

    }

  }

  changeCualidad(value: any) {
    this.maxValue = 0;
    this.minValue = 0;
    let values: Array<string> = value.value.split("-");

    this.showBooleanValue = false;
    this.showTextValue = false;
    this.showRangeValue = false;

    this.filterUnidades = this.unidades.filter((x: any) => x.IdUnidad == values[0]);
    if (this.filterUnidades) {
      this.unidad = this.filterUnidades[0].UnidadDeMedida;
      this.idUnidadPersonal = this.filterUnidades[0].Id;
      this.maxValue = this.filterUnidades[0].Maximo;
      this.minValue = this.filterUnidades[0].Minimo;
      this.max = this.maxValue;
      this.min = this.minValue;

    }


    this.IdTipoUnidadMedida = Number.parseInt(values[0]);

    if (Number.parseInt(values[0]) == 1) {
      this.showBooleanValue = true;
      this.hasValues = false;
    }

    if (Number.parseInt(values[0]) == 2) {
      this.showTextValue = true;
    }

    if (Number.parseInt(values[0]) >= 3) {
      this.showRangeValue = true;
    }


    this.cualidad = values[2];
  }

  changeUnidad(value: any) {
    let splitElement = value.value.split("*")

    this.idUnidadPersonal = splitElement[1];
    this.maxValue = splitElement[2];
    this.minValue = splitElement[3];
    this.unidad = splitElement[0];
    this.max = this.maxValue;
    this.min = this.minValue;
  }

  setValueRange(value: any, op: number) {
    this.hasValues = true;
    switch (op) {
      case 1:
        this.minValue = value.value;
        break;
      case 2:
        this.maxValue = value.value;
        break;
    }
  }

  setValueCua(value: any, op: number) {
    switch (op) {
      case 1:
        this.min = value.value;
        break;
      case 2:
        this.max = value.value;
        break;
    }
  }

  applyQualityFilter(modal: any) {

    // this.copyStorageLikedSections.forEach((sections: any) => {
    //   sections.Secciones.forEach((dish: any) => {
    //     dish.Platos = [];
    //   });
    // });

    // this.filterQuality = false;
    // this.filteredDishes = [];
    // let index = 0;
    // let subIndex = 0;


    // this.itemMenu.secciones.forEach((sections: any) => {
    //   subIndex = 0;
    //   sections.Secciones.forEach((section: any) => {

    //     section.Platos.forEach((dish: any) => {

    //       if (dish.descCualidades != null) {
    //         dish.descCualidades.forEach((quality: any) => {
    //           if (quality.Nombre == this.cualidad) {
    //             // this.copyFilteredSections[index].Secciones[subIndex].Platos.push(dish);
    //             if (this.showBooleanValue) {
    //               if (quality.Valor == this.unidad) {
    //                 this.copyFilteredSections[index].Secciones[subIndex].Platos.push(dish);
    //               }
    //             } else {
    //               if (quality.Desc == this.unidad) {

    //                 if (quality.Valor >= this.minValue && quality.Valor <= this.maxValue) {

    //                   this.copyFilteredSections[index].Secciones[subIndex].Platos.push(dish);
    //                 }

    //               }
    //             }
    //           }
    //         });
    //       }

    //     });
    //     subIndex++;
    //   });
    //   index++;
    // });


    // this.copyFilteredSections.forEach((sections: any) => {
    //   sections.Secciones.forEach((section: any) => {
    //     if (section.Platos.length > 0) {
    //       this.counter++;
    //     }
    //   });
    // });

    // this.modalService.dismissAll(modal);

    // if (this.counter == 0) {
    //   // this.toastr.error('El restaurant no ha ingresado esta Cualidad Funcional a sus platos', 'Sin coincidencias');
    // } else {
    //   this.filterQuality = true;
    // }

  }

  closeMenu() {
    setTimeout(this.closeAddExpenseModal.nativeElement.click(), 4000);
    setTimeout(this.closeModal.nativeElement.click(), 4000);
  }


  openModal(content: any, isInvitatedUser: boolean = false) {
    this.isInvitatedUser = isInvitatedUser;
    if (isInvitatedUser) {
      this.userInformation = JSON.parse(this.sessionService.getData('invitatedUserInformation'));
      this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title', centered: true });

    } else {
      this.userInformation = JSON.parse(this.sessionService.getData('userInformation'));
      if (this.userInformation === null) {
        this.modalLogin.showModal(); // Llama a la función showModal del componente secundario
      } else {
        this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title', centered: true });
      }
    }


    this.monedaUser = this.userInformation.moneyType;
    this.idiomaUser = this.userInformation.lenguajeType;

  }

  openModalMoreFilter(content: any, event: Event) {
    this.showDropdownMenu = false;

    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title', centered: true });
  }


  deleteProfile() {
    if (!this.isInvitatedUser) {
      this.sessionService.clearData("userInformation");
      this.sessionService.clearData("showModal");
      this.toastr.success("Sesión cerrada!");
      this.isInvitatedUser = true;
    } else {
      this.sessionService.clearData("invitatedUserInformation");
      this.sessionService.clearData("userQualities");
      this.toastr.success("Datos borrados!");
    }
    this.modalService.dismissAll(this.modalProfile);

    location.reload();
  }

  openBackDropCustomClass(content: any) {
    this.modalService.open(content, { centered: true, backdropClass: 'light-blue-backdrop', scrollable: true }).result.then((result) => {

    }, (reason) => {

    });
    this.listLikedQualities = [];
    if (!this.isInvitatedUser) {
      this.userService.getLikedQualities(this.userInformation.email).subscribe((response: Array<ListLikedQualities>) => {
        if (response) {
          this.listLikedQualities = response;
          console.log(response)
        } else {
          this.toastr.error('No existen datos que mostrar!');
        }
      });
    } else {
      // this.sessionService.setData("userQualities", new Array<any>);
      const userQualitiesData = this.sessionService.getData("userQualities");
      const userQualitiesArray = userQualitiesData ? JSON.parse(userQualitiesData) : new Array<any>;
      this.listLikedQualities = userQualitiesArray;
    }
  }

  dismissModal(modal: any) {
    this.modalService.dismissAll(modal);
  }

  setPersonalQualitys() {
    let personalQuality = {
      cualidad: 0,
      unidad: 0,
      valor: ""
    };



    if (!this.showBooleanValue) {
      personalQuality.cualidad = parseInt(this.cualidad);
      personalQuality.unidad = this.idUnidadPersonal;
      personalQuality.valor = this.minValue + "-" + this.maxValue;
    } else {
      personalQuality.cualidad = parseInt(this.cualidad);
      personalQuality.unidad = this.idUnidadPersonal;
      personalQuality.valor = this.unidad;
    }

    const likedQuality = new LikedQualities();
    likedQuality.qualityId = personalQuality.cualidad;
    likedQuality.unityMesureId = personalQuality.unidad;
    likedQuality.email = this.userInformation.email;
    likedQuality.max = !this.showBooleanValue ? this.max : 0;
    likedQuality.min = !this.showBooleanValue ? this.min : 0;
    likedQuality.text = !this.showBooleanValue ? "" : personalQuality.valor;
    likedQuality.logic = this.showBooleanValue ? true : false;
    likedQuality.status = true;
    this.loading = true;

    if (!this.isInvitatedUser) {
      this.userService.setLikedQualities(likedQuality).subscribe((response: boolean) => {
        this.loading = false;
        if (response) {
          this.toastr.success('Cambios guardados correctamente!');
          this.userService.getLikedQualities(this.userInformation.email).subscribe((response: Array<ListLikedQualities>) => {
            if (response) {
              this.listLikedQualities = response;
            } else {
              this.toastr.error('No existen datos que mostrar!');
            }
          });
        } else {
          this.toastr.error('Surgió un error, favor de intentar más tarde!');
        }
      });
    } else {
      //cualidades
      const cualidad = this.cualidades.filter((x: any) => x.Id == likedQuality.qualityId);
      const unidad = this.filterUnidades.filter((x: any) => x.Id == likedQuality.unityMesureId);
      let objQualities = {
        IdCualidad: likedQuality.qualityId,
        IdUnidad: likedQuality.unityMesureId,
        TipoUnidad: cualidad[0].Nombre,
        Unidad: unidad[0].UnidadDeMedida,
        logic: likedQuality.logic,
        max: likedQuality.max,
        min: likedQuality.min,
        text: likedQuality.text
      }

      try {
        const userQualitiesData = this.sessionService.getData("userQualities");
        const userQualitiesArray = userQualitiesData ? JSON.parse(userQualitiesData) : new Array<any>;

        userQualitiesArray.push(objQualities);
        this.listLikedQualities = userQualitiesArray;
        this.sessionService.setData("userQualities", JSON.stringify(userQualitiesArray));

        setTimeout(() => {
          this.loading = false;
          this.toastr.success('Cambios guardados correctamente!');
        }, 300);
        // Ahora userQualitiesArray es un arreglo de JavaScript
      } catch (error) {
        this.toastr.error('Surgió un error, favor de intentar más tarde!');
      }
    }

  }

  deleteMyQuality(item: any) {


    const likedQuality = new LikedQualities();
    likedQuality.qualityId = item.IdCualidad;
    likedQuality.unityMesureId = item.IdUnidad;
    likedQuality.email = this.userInformation.email;
    likedQuality.status = false;

    this.loading = true;

    if (!this.isInvitatedUser) {
      this.userService.setLikedQualities(likedQuality).subscribe((response: boolean) => {
        this.loading = false;
        if (response) {
          this.toastr.success('Cambios guardados correctamente!');
          this.userService.getLikedQualities(this.userInformation.email).subscribe((response: Array<ListLikedQualities>) => {
            if (response) {
              this.listLikedQualities = response;
            } else {
              this.toastr.error('No existen datos que mostrar!');
            }
          });
        } else {
          this.toastr.error('Surgió un error, favor de intentar más tarde!');
        }
      });
    } else {
      const userQualitiesData = this.sessionService.getData("userQualities");
      const userQualitiesArray = userQualitiesData ? JSON.parse(userQualitiesData) : new Array<any>;

      const itemQualityIndex = userQualitiesArray.findIndex((x: any) => x.IdCualidad == item.IdCualidad && x.IdUnidad == item.IdUnidad);
      userQualitiesArray.splice(itemQualityIndex, 1);

      this.listLikedQualities = userQualitiesArray;
      this.sessionService.setData("userQualities", JSON.stringify(userQualitiesArray));

      setTimeout(() => {
        this.loading = false;
        this.toastr.success('Cambios guardados correctamente!');
      }, 300);
    }
  }




  saveGeneralConfiguration() {
    let data = new TempUser();

    data.email = this.isInvitatedUser ? "" : this.userInformation.email;
    data.moneyType = this.monedaUser;
    data.lenguajeType = this.idiomaUser;
    data.invitatedUser = false;
    this.loading = true;

    if (this.isInvitatedUser) {
      this.sessionService.setData('invitatedUserInformation', JSON.stringify(data));
      setTimeout(() => {
        this.loading = false;
      }, 300);
    } else {
      this.userService.editTemporalUser(data).subscribe((response: any) => {

        if (!response.error) {
          this.toastr.success('Cambios guardados correctamente!');
          this.sessionService.setData('userInformation', JSON.stringify(response.Response));

          location.reload();
        } else {
          this.toastr.error('Surgió un error, favor de intentar más tarde!');
        }
      });
    }



  }


  getBackgroundStyle(imageUrl: string | undefined) {
    imageUrl = imageUrl?.replace('https://bravum.cl/Images', 'assets/Images');
    const backgroundImage = imageUrl ? `url(${this.getUrlImage(imageUrl)})` : 'url(https://placehold.it/70x70)';
  
    return {
      'background': backgroundImage,
      'background-repeat': 'no-repeat',
      'background-size': '140px',
      'background-position': 'left center',
      'width': '140px',
      'height': '140px',
      'margin': 'auto',
      'border-radius': '15px',
      'position': 'relative'
    };
  }
  

  onInputChange(event: Event): void {
    const valor = (event.target as HTMLInputElement).value;
    if (valor.length == 0) {
      this.deleteFilter(0);
    }
  }

  toggleChat() {
    this.isOpenChat = !this.isOpenChat;
    this.scrollToBottom();
  }

  hiddeToggleChat() {
    this.isOpenChat = false;
  }

  callGTP(mensaje: string) {
    this.dishesIA = [];
    this.dishes.forEach((dish: any) => {
      let obj: any = {
        name: dish.Nombre,
        description: dish.Descripcion,
        foodQualities: []
      };

      dish.descCualidades.forEach((element: any) => {
        let objQualities: any = {
          quality: element.Nombre,
          description: element.Desc,
          value: element.Valor
        }

        obj.foodQualities.push(objQualities)
      });
      this.dishesIA.push(obj);
    });


    if (this.conversation.length == 2) {
      this.messages.push({
        role: "assistant", content:

          "Eres un asistente útil y respondes preguntas sobre comida. Esto es lo que sabes al respecto:\n\n" + JSON.stringify(this.dishesIA)
          + "\n\nTrabajarás con la información proporcionada durante la conversación. En tu salida, siempre debes devolver la siguiente estructura: { 'respuesta': '', 'platos': [] }."
          + "\n\nEn el atributo 'platos', devuelve un arreglo de cadenas (string[]), donde cada elemento del arreglo es el nombre de un plato. Los nombres deben ser devueltos como cadenas de texto individuales dentro del arreglo, sin comas ni otros delimitadores."
          + "\n\nEl atributo 'respuesta' debe contener la información que sabes respecto a la consulta realizada."
          + "\n\nSiempre devuelve el objeto con la estructura exacta { 'respuesta': '', 'platos': [] }, sin añadir información extra ni modificar el formato."
      });
    }

    this.messages.push({ role: "user", content: mensaje });

    this.openAi.sendMessage(this.messages).subscribe((response: any) => {
      if (response) {

        setTimeout(() => { }, 8000);
        this.conversation = this.conversation.filter(msg => msg.message !== 'Cargando...');
        var cleanText = response.choices[0].message.content.replace(/'/g, '"');
        const parsedResponse = JSON.parse(cleanText);

        const apiResponse = new OpenApiResponse(parsedResponse.respuesta, parsedResponse.platos);

        console.log(apiResponse)
        if (apiResponse.response === undefined || apiResponse.response == "") {
          if (response.dishes === undefined) {

            this.conversation.push({ sender: 'server', message: "Lo siento, no logro entender. Podrías escribirlo de otra manera.", type: 2 });
          }
          else if (apiResponse.dishes.length == 0) {

            this.conversation.push({ sender: 'server', message: "Lo siento, no logro entender. Podrías escribirlo de otra manera.", type: 2 });
          } else {

            this.conversation.push({ sender: 'server', message: "Claro, te muestro lo que encontré.", type: 2 });
          }
        }


        if (apiResponse.dishes.length > 0) {
          const nombres = apiResponse.dishes.map((nombre: string) => nombre.trim());
          this.messages.push({ role: 'assistant', content: JSON.stringify(nombres) });
          this.setFilters(4, false, "", nombres);
        }

        this.conversation.push({ sender: 'server', message: apiResponse.response, type: 2 });

        this.scrollToBottom();
      }
    });

    console.log(this.messages)
  }

  callGPTImages(image: string) {
    this.openAi.lookForImages(image).subscribe((response: any) => {
      if (response) {
        if (response.choices[0].message.content == "null") {
          this.conversation = this.conversation.filter(msg => msg.message !== 'Buscando...');
          this.conversation.push({ sender: 'server', message: "Lo siento, no estoy listo para responder eso.", type: 1 });
          this.scrollToBottom();
        } else {
          setTimeout(() => { }, 500);
          this.conversation = this.conversation.filter(msg => msg.message !== 'Buscando...');
          var cleanText = response.choices[0].message.content.replace(/'/g, '"');
          const object: OpenAIImage = JSON.parse(cleanText)
          this.scrollToBottom();


          this.conversation.push({ sender: 'server', message: "Por supuesto, te muestro todo lo relacionado con la imagen que me proporcionas.", type: 2 });

          if (object.Product) {
            this.searchName = object.Product;
            this.setFilters(0);
          }

        }

      }
    });
  }

  sendMessage() {
    if (this.messagechat.trim() !== '') {
      this.conversation.push({ sender: 'user', message: this.messagechat, type: 1 });
      this.callGTP(this.messagechat);
      this.messagechat = '';
      this.conversation.push({ sender: 'server', message: 'Cargando...', type: 1 });
      this.scrollToBottom();
    }
  }

  scrollToBottom(): void {
    setTimeout(() => {
      try {
        this.chatContainer.nativeElement.scrollTop = this.chatContainer.nativeElement.scrollHeight;
      } catch (err) { }
    });
  }

  onOverlayClick(event: MouseEvent) {
    // Verificar si el clic fue fuera del chat-container
    const target = event.target as HTMLElement;
    if (!target.closest('.chat-container')) {
      this.isOpenChat = false;
    }
  }
  toggleDropdownMenu() {
    this.showDropdownMenu = true;

    this.modalService.dismissAll(this.modalMoreFiltes);
  }

  onFileInputClick(): void {
    const fileInput = document.getElementById('fileInput') as HTMLInputElement;
    fileInput.click();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      var reader = new FileReader();

      reader.readAsDataURL(input.files[0]); // read file as data url

      reader.onload = (event: any) => { // called once readAsDataURL is completed
        this.urlImg = event.target.result.toString();

        this.conversation.push({ sender: 'user', message: "", type: 3 });
        this.conversation.push({ sender: 'server', message: 'Buscando...', type: 1 });
        this.callGPTImages(this.urlImg);
      }
    }
  }

  filtrarPlatosPorNombre(nombres: string[]) {
    const copySections = JSON.parse(JSON.stringify(this.sections));
    this.sections.forEach((sections: any) => {
      sections.Secciones.forEach((section: any) => {
        section.Platos = []
      });
    });
  }

  addToCart(dish: any) {
    console.log(dish)
    let objProduct = new ProductsCart();
    objProduct.id_product = dish.IDComercio;
    objProduct.name_product = dish.Nombre;
    objProduct.price_product = dish.Precio;
    objProduct.amount_product = 1;
    
    this.cart.products.push(objProduct)
    console.log(this.cart)
  }
}