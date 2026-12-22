import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DeviceDetectorService } from 'ngx-device-detector';
import { Menu } from 'src/app/models/dto/menu';
import { GeolocationService } from 'src/app/services/geolocation.service';
import { Restaurant } from '../../models/dto/restaurant';
import { RestaurantService } from '../../services/restaurant.service';
import { ModalDismissReasons, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  menu: any = Array<Menu>;
  restaurants: any = Array<Restaurant>();
  public loading = false;
  deviceInfo: any = null;
  @ViewChild('miModal', { static: true }) miModal: any = TemplateRef<any>;
 


  constructor(private _restaurantService: RestaurantService, private router: Router, private deviceService: DeviceDetectorService, 
    private geolocationService: GeolocationService, private modalService: NgbModal,  private toastr: ToastrService, 
    public fb: FormBuilder) { 
      
      
    }

  ngOnInit(): void {

   

    this.menu = [
      {
        name: "Restaurantes",
        type: 1,
        path: "#restaurants"
      },
      {
        name: "Tipo Moneda",
        type: 2,
        path: "#",
        options: [
          {
            name: "MXN"
          },
          {
            name: "USD"
          }
        ]
      }
    ]

    this._restaurantService.getRestaurants().subscribe((response: Array<Restaurant>) => {
      this.restaurants = response;
      this.loading = false;

    });
  }

  
  
  
  goMenu(restaurant: Restaurant) {
    this.router.navigate(['/menu/' + restaurant.IdComercio + '/0'], {
      state: {
        restaurant: restaurant
      }
    });
  }

  
}
