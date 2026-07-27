import { Component, inject } from '@angular/core';
import { PartnersService } from '../partners.service';
import { PartnerCard } from '../partner-card/partner-card'; //

@Component({
  selector: 'app-partners-list',
  imports: [PartnerCard],
  templateUrl: './partners-list.html',
  styleUrl: './partners-list.css',
})
export class PartnersList {
  private partnersService = inject(PartnersService);
  partners = this.partnersService.getPartners();
}
