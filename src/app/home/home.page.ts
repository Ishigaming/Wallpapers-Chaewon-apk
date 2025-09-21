import { Component } from '@angular/core';
import myCustomPlugins from "src/app/plugins/myCustomPlugins";
import { Preferences } from "@capacitor/preferences";


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  constructor() {}

  public async callPlugin() {
    console.log('Calling the pluging...');
    await Preferences.set( {
      key: "user",
      value: JSON.stringify({
        name: 'Jane Doe',
      }),
    });
    const resp = await myCustomPlugins.execute();
    console.log("LOG: RESPONSE FROM PLUGIN", JSON.stringify(resp));
  }
}
