import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { BoardComponent } from './components/board/board.component';
import { PositionTextComponent } from './components/position-text/position-text.component';


@NgModule({
  declarations: [
    App,
    BoardComponent,
    PositionTextComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
