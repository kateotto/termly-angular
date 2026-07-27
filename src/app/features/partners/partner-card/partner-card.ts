import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Partner } from '../partner.model';
import { Card } from '../../../shared/components/card/card';

@Component({
  selector: 'app-partner-card',
  imports: [Card, RouterLink],
  templateUrl: './partner-card.html',
  styleUrl: './partner-card.css',
})
export class PartnerCard {
  partner = input.required<Partner>();
}
