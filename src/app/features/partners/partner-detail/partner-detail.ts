import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PartnersService } from '../partners.service';

@Component({
  selector: 'app-partner-detail',
  imports: [RouterLink],
  templateUrl: './partner-detail.html',
  styleUrl: './partner-detail.css',
})
export class PartnerDetail {
  private route = inject(ActivatedRoute);
  private partnerService = inject(PartnersService);

  private id = this.route.snapshot.paramMap.get('id') ?? '';

  partner = computed(() => this.partnerService.getPartnerById(this.id));
}
