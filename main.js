import {injectQuery as __vite__injectQuery} from "/@vite/client";
import {createHotContext as __vite__createHotContext} from "/@vite/client";
import.meta.hot = __vite__createHotContext("/main.js");
// src/main.ts
import {bootstrapApplication} from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@angular_platform-browser.js?v=8d61a391";
import {RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules} from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@angular_router.js?v=8d61a391";
import {IonicRouteStrategy, provideIonicAngular} from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@ionic_angular_standalone.js?v=8d61a391";

// src/app/home/home.page.ts
import {Component} from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@angular_core.js?v=8d61a391";
import {CommonModule} from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@angular_common.js?v=8d61a391";
import {IonicModule} from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@ionic_angular.js?v=8d61a391";
import {FormsModule} from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@angular_forms.js?v=8d61a391";
import*as i0 from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@angular_core.js?v=8d61a391";
import*as i1 from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@angular_common_http.js?v=8d61a391";
import*as i2 from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@angular_common.js?v=8d61a391";
import*as i3 from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@ionic_angular.js?v=8d61a391";
import*as i4 from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@angular_forms.js?v=8d61a391";
function HomePage_ion_item_8_Template(rf, ctx) {
    if (rf & 1) {
        i0.\u0275\u0275elementStart(0, "ion-item")(1, "ion-label");
        i0.\u0275\u0275text(2, "Loading data...");
        i0.\u0275\u0275elementEnd()();
    }
}
function HomePage_ion_item_12_Template(rf, ctx) {
    if (rf & 1) {
        i0.\u0275\u0275elementStart(0, "ion-item")(1, "ion-label")(2, "h2");
        i0.\u0275\u0275text(3);
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(4, "p");
        i0.\u0275\u0275text(5);
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(6, "p");
        i0.\u0275\u0275text(7, " 24h: ");
        i0.\u0275\u0275elementStart(8, "span");
        i0.\u0275\u0275text(9);
        i0.\u0275\u0275elementEnd()()();
        i0.\u0275\u0275elementStart(10, "ion-badge", 7);
        i0.\u0275\u0275text(11);
        i0.\u0275\u0275elementEnd()();
    }
    if (rf & 2) {
        const crypto_r1 = ctx.$implicit;
        const ctx_r1 = i0.\u0275\u0275nextContext();
        i0.\u0275\u0275advance(3);
        i0.\u0275\u0275textInterpolate2("", crypto_r1.rank, ". ", crypto_r1.name);
        i0.\u0275\u0275advance(2);
        i0.\u0275\u0275textInterpolate(crypto_r1.symbol);
        i0.\u0275\u0275advance(3);
        i0.\u0275\u0275styleProp("color", ctx_r1.getColor(crypto_r1.percent_change_24h));
        i0.\u0275\u0275advance();
        i0.\u0275\u0275textInterpolate2(" ", ctx_r1.getArrow(crypto_r1.percent_change_24h), " ", crypto_r1.percent_change_24h, "% ");
        i0.\u0275\u0275advance(2);
        i0.\u0275\u0275textInterpolate1(" $", crypto_r1.price_usd, " ");
    }
}
var _HomePage = class _HomePage {
    constructor(http) {
        this.http = http;
        this.cryptos = [];
        this.filteredCryptos = [];
        this.searchText = "";
        this.isLoading = false;
    }
    ngOnInit() {
        this.loadData();
    }
    // 🔄 BUTTON REFRESH
    loadData() {
        this.isLoading = true;
        this.http.get("https://api.coinlore.net/api/tickers/").subscribe({
            next: (res) => {
                this.cryptos = res.data || [];
                this.filteredCryptos = this.cryptos;
                this.isLoading = false;
            }
            ,
            error: () => {
                this.isLoading = false;
            }
        });
    }
    filterData() {
        const text = this.searchText.toLowerCase();
        this.filteredCryptos = this.cryptos.filter( (c) => c.name.toLowerCase().includes(text) || c.symbol.toLowerCase().includes(text));
    }
    getColor(change) {
        return parseFloat(change) >= 0 ? "success" : "danger";
    }
    getArrow(change) {
        return parseFloat(change) >= 0 ? "\u25B2" : "\u25BC";
    }
}
;
_HomePage.\u0275fac = function HomePage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HomePage)(i0.\u0275\u0275directiveInject(i1.HttpClient));
}
;
_HomePage.\u0275cmp = /* @__PURE__ */
i0.\u0275\u0275defineComponent({
    type: _HomePage,
    selectors: [["app-home"]],
    decls: 13,
    vars: 3,
    consts: [["color", "dark"], ["slot", "end"], [3, "click"], [1, "ion-padding"], [4, "ngIf"], ["placeholder", "Search coin (BTC, ETH...)", 3, "ngModelChange", "ionInput", "ngModel"], [4, "ngFor", "ngForOf"], ["slot", "end", "color", "primary"]],
    template: function HomePage_Template(rf, ctx) {
        if (rf & 1) {
            i0.\u0275\u0275elementStart(0, "ion-header")(1, "ion-toolbar", 0)(2, "ion-title");
            i0.\u0275\u0275text(3, "Crypto Market");
            i0.\u0275\u0275elementEnd();
            i0.\u0275\u0275elementStart(4, "ion-buttons", 1)(5, "ion-button", 2);
            i0.\u0275\u0275listener("click", function HomePage_Template_ion_button_click_5_listener() {
                return ctx.loadData();
            });
            i0.\u0275\u0275text(6, " \u{1F504} Refresh ");
            i0.\u0275\u0275elementEnd()()()();
            i0.\u0275\u0275elementStart(7, "ion-content", 3);
            i0.\u0275\u0275template(8, HomePage_ion_item_8_Template, 3, 0, "ion-item", 4);
            i0.\u0275\u0275elementStart(9, "ion-item")(10, "ion-input", 5);
            i0.\u0275\u0275twoWayListener("ngModelChange", function HomePage_Template_ion_input_ngModelChange_10_listener($event) {
                i0.\u0275\u0275twoWayBindingSet(ctx.searchText, $event) || (ctx.searchText = $event);
                return $event;
            });
            i0.\u0275\u0275listener("ionInput", function HomePage_Template_ion_input_ionInput_10_listener() {
                return ctx.filterData();
            });
            i0.\u0275\u0275elementEnd()();
            i0.\u0275\u0275elementStart(11, "ion-list");
            i0.\u0275\u0275template(12, HomePage_ion_item_12_Template, 12, 8, "ion-item", 6);
            i0.\u0275\u0275elementEnd()();
        }
        if (rf & 2) {
            i0.\u0275\u0275advance(8);
            i0.\u0275\u0275property("ngIf", ctx.isLoading);
            i0.\u0275\u0275advance(2);
            i0.\u0275\u0275twoWayProperty("ngModel", ctx.searchText);
            i0.\u0275\u0275advance(2);
            i0.\u0275\u0275property("ngForOf", ctx.filteredCryptos);
        }
    },
    dependencies: [CommonModule, i2.NgClass, i2.NgComponentOutlet, i2.NgForOf, i2.NgIf, i2.NgTemplateOutlet, i2.NgStyle, i2.NgSwitch, i2.NgSwitchCase, i2.NgSwitchDefault, i2.NgPlural, i2.NgPluralCase, IonicModule, i3.IonAccordion, i3.IonAccordionGroup, i3.IonActionSheet, i3.IonAlert, i3.IonApp, i3.IonAvatar, i3.IonBackdrop, i3.IonBadge, i3.IonBreadcrumb, i3.IonBreadcrumbs, i3.IonButton, i3.IonButtons, i3.IonCard, i3.IonCardContent, i3.IonCardHeader, i3.IonCardSubtitle, i3.IonCardTitle, i3.IonCheckbox, i3.IonChip, i3.IonCol, i3.IonContent, i3.IonDatetime, i3.IonDatetimeButton, i3.IonFab, i3.IonFabButton, i3.IonFabList, i3.IonFooter, i3.IonGrid, i3.IonHeader, i3.IonIcon, i3.IonImg, i3.IonInfiniteScroll, i3.IonInfiniteScrollContent, i3.IonInput, i3.IonInputOtp, i3.IonInputPasswordToggle, i3.IonItem, i3.IonItemDivider, i3.IonItemGroup, i3.IonItemOption, i3.IonItemOptions, i3.IonItemSliding, i3.IonLabel, i3.IonList, i3.IonListHeader, i3.IonLoading, i3.IonMenu, i3.IonMenuButton, i3.IonMenuToggle, i3.IonNavLink, i3.IonNote, i3.IonPicker, i3.IonPickerColumn, i3.IonPickerColumnOption, i3.IonPickerLegacy, i3.IonProgressBar, i3.IonRadio, i3.IonRadioGroup, i3.IonRange, i3.IonRefresher, i3.IonRefresherContent, i3.IonReorder, i3.IonReorderGroup, i3.IonRippleEffect, i3.IonRow, i3.IonSearchbar, i3.IonSegment, i3.IonSegmentButton, i3.IonSegmentContent, i3.IonSegmentView, i3.IonSelect, i3.IonSelectModal, i3.IonSelectOption, i3.IonSkeletonText, i3.IonSpinner, i3.IonSplitPane, i3.IonTab, i3.IonTabBar, i3.IonTabButton, i3.IonText, i3.IonTextarea, i3.IonThumbnail, i3.IonTitle, i3.IonToast, i3.IonToggle, i3.IonToolbar, i3.IonModal, i3.IonPopover, i3.BooleanValueAccessor, i3.NumericValueAccessor, i3.SelectValueAccessor, i3.TextValueAccessor, i3.IonTabs, i3.IonRouterOutlet, i3.IonBackButton, i3.IonNav, i3.RouterLinkDelegate, i3.RouterLinkWithHrefDelegate, i3.IonMinValidator, i3.IonMaxValidator, FormsModule, i4.\u0275NgNoValidate, i4.NgSelectOption, i4.\u0275NgSelectMultipleOption, i4.DefaultValueAccessor, i4.NumberValueAccessor, i4.RangeValueAccessor, i4.CheckboxControlValueAccessor, i4.SelectControlValueAccessor, i4.SelectMultipleControlValueAccessor, i4.RadioControlValueAccessor, i4.NgControlStatus, i4.NgControlStatusGroup, i4.RequiredValidator, i4.MinLengthValidator, i4.MaxLengthValidator, i4.PatternValidator, i4.CheckboxRequiredValidator, i4.EmailValidator, i4.MinValidator, i4.MaxValidator, i4.NgModel, i4.NgModelGroup, i4.NgForm, i2.AsyncPipe, i2.UpperCasePipe, i2.LowerCasePipe, i2.JsonPipe, i2.SlicePipe, i2.DecimalPipe, i2.PercentPipe, i2.TitleCasePipe, i2.CurrencyPipe, i2.DatePipe, i2.I18nPluralPipe, i2.I18nSelectPipe, i2.KeyValuePipe],
    styles: ["\n\nion-content[_ngcontent-%COMP%] {\n  --background: #0f172a;\n  color: white;\n}\nion-card[_ngcontent-%COMP%] {\n  border-radius: 15px;\n}\nion-item[_ngcontent-%COMP%] {\n  --background: #1e293b;\n  color: white;\n  margin-bottom: 5px;\n  border-radius: 10px;\n}\nh2[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: bold;\n}\n/*# sourceMappingURL=home.page.css.map */"]
});
var HomePage = _HomePage;
( () => {
    (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(HomePage, [{
        type: Component,
        args: [{
            selector: "app-home",
            standalone: true,
            imports: [CommonModule, IonicModule, FormsModule],
            template: '<ion-header>\n  <ion-toolbar color="dark">\n    <ion-title>Crypto Market</ion-title>\n\n    <!-- \u{1F504} REFRESH BUTTON -->\n    <ion-buttons slot="end">\n      <ion-button (click)="loadData()">\n        \u{1F504} Refresh\n      </ion-button>\n    </ion-buttons>\n\n  </ion-toolbar>\n</ion-header>\n\n<ion-content class="ion-padding">\n\n  <!-- LOADING -->\n  <ion-item *ngIf="isLoading">\n    <ion-label>Loading data...</ion-label>\n  </ion-item>\n\n  <!-- SEARCH -->\n  <ion-item>\n    <ion-input\n      placeholder="Search coin (BTC, ETH...)"\n      [(ngModel)]="searchText"\n      (ionInput)="filterData()">\n    </ion-input>\n  </ion-item>\n\n  <!-- LIST -->\n  <ion-list>\n\n    <ion-item *ngFor="let crypto of filteredCryptos">\n\n      <ion-label>\n        <h2>{{ crypto.rank }}. {{ crypto.name }}</h2>\n        <p>{{ crypto.symbol }}</p>\n\n        <p>\n          24h:\n          <span [style.color]="getColor(crypto.percent_change_24h)">\n            {{ getArrow(crypto.percent_change_24h) }}\n            {{ crypto.percent_change_24h }}%\n          </span>\n        </p>\n      </ion-label>\n\n      <ion-badge slot="end" color="primary">\n        ${{ crypto.price_usd }}\n      </ion-badge>\n\n    </ion-item>\n\n  </ion-list>\n\n</ion-content>',
            styles: ["/* src/app/home/home.page.scss */\nion-content {\n  --background: #0f172a;\n  color: white;\n}\nion-card {\n  border-radius: 15px;\n}\nion-item {\n  --background: #1e293b;\n  color: white;\n  margin-bottom: 5px;\n  border-radius: 10px;\n}\nh2 {\n  font-size: 16px;\n  font-weight: bold;\n}\n/*# sourceMappingURL=home.page.css.map */\n"]
        }]
    }], () => [{
        type: i1.HttpClient
    }], null);
}
)();
( () => {
    (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassDebugInfo(HomePage, {
        className: "HomePage",
        filePath: "src/app/home/home.page.ts",
        lineNumber: 14
    });
}
)();
( () => {
    const id = "src%2Fapp%2Fhome%2Fhome.page.ts%40HomePage";
    function HomePage_HmrLoad(t) {
        import(/* @vite-ignore */
        __vite__injectQuery(i0.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')).then( (m) => m.default && i0.\u0275\u0275replaceMetadata(HomePage, m.default, [i0, i2, i3, i4, i1], [CommonModule, IonicModule, FormsModule, Component], import.meta, id));
    }
    (typeof ngDevMode === "undefined" || ngDevMode) && HomePage_HmrLoad(Date.now());
    (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && HomePage_HmrLoad(d.timestamp)));
}
)();

// src/app/app.routes.ts
var routes = [{
    path: "",
    component: HomePage
}];

// src/app/app.component.ts
import {Component as Component2} from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@angular_core.js?v=8d61a391";
import {IonicModule as IonicModule2} from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@ionic_angular.js?v=8d61a391";
import {RouterModule} from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@angular_router.js?v=8d61a391";
import*as i02 from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@angular_core.js?v=8d61a391";
import*as i12 from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@ionic_angular.js?v=8d61a391";
import*as i22 from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@angular_router.js?v=8d61a391";
var _AppComponent = class _AppComponent {
}
;
_AppComponent.\u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
}
;
_AppComponent.\u0275cmp = /* @__PURE__ */
i02.\u0275\u0275defineComponent({
    type: _AppComponent,
    selectors: [["app-root"]],
    decls: 2,
    vars: 0,
    template: function AppComponent_Template(rf, ctx) {
        if (rf & 1) {
            i02.\u0275\u0275elementStart(0, "ion-app");
            i02.\u0275\u0275element(1, "ion-router-outlet");
            i02.\u0275\u0275elementEnd();
        }
    },
    dependencies: [IonicModule2, i12.IonAccordion, i12.IonAccordionGroup, i12.IonActionSheet, i12.IonAlert, i12.IonApp, i12.IonAvatar, i12.IonBackdrop, i12.IonBadge, i12.IonBreadcrumb, i12.IonBreadcrumbs, i12.IonButton, i12.IonButtons, i12.IonCard, i12.IonCardContent, i12.IonCardHeader, i12.IonCardSubtitle, i12.IonCardTitle, i12.IonCheckbox, i12.IonChip, i12.IonCol, i12.IonContent, i12.IonDatetime, i12.IonDatetimeButton, i12.IonFab, i12.IonFabButton, i12.IonFabList, i12.IonFooter, i12.IonGrid, i12.IonHeader, i12.IonIcon, i12.IonImg, i12.IonInfiniteScroll, i12.IonInfiniteScrollContent, i12.IonInput, i12.IonInputOtp, i12.IonInputPasswordToggle, i12.IonItem, i12.IonItemDivider, i12.IonItemGroup, i12.IonItemOption, i12.IonItemOptions, i12.IonItemSliding, i12.IonLabel, i12.IonList, i12.IonListHeader, i12.IonLoading, i12.IonMenu, i12.IonMenuButton, i12.IonMenuToggle, i12.IonNavLink, i12.IonNote, i12.IonPicker, i12.IonPickerColumn, i12.IonPickerColumnOption, i12.IonPickerLegacy, i12.IonProgressBar, i12.IonRadio, i12.IonRadioGroup, i12.IonRange, i12.IonRefresher, i12.IonRefresherContent, i12.IonReorder, i12.IonReorderGroup, i12.IonRippleEffect, i12.IonRow, i12.IonSearchbar, i12.IonSegment, i12.IonSegmentButton, i12.IonSegmentContent, i12.IonSegmentView, i12.IonSelect, i12.IonSelectModal, i12.IonSelectOption, i12.IonSkeletonText, i12.IonSpinner, i12.IonSplitPane, i12.IonTab, i12.IonTabBar, i12.IonTabButton, i12.IonText, i12.IonTextarea, i12.IonThumbnail, i12.IonTitle, i12.IonToast, i12.IonToggle, i12.IonToolbar, i12.IonModal, i12.IonPopover, i12.BooleanValueAccessor, i12.NumericValueAccessor, i12.SelectValueAccessor, i12.TextValueAccessor, i12.IonTabs, i12.IonRouterOutlet, i12.IonBackButton, i12.IonNav, i12.RouterLinkDelegate, i12.RouterLinkWithHrefDelegate, i12.IonMinValidator, i12.IonMaxValidator, RouterModule, i22.RouterOutlet, i22.RouterLink, i22.RouterLinkActive, i22.\u0275EmptyOutletComponent],
    encapsulation: 2
});
var AppComponent = _AppComponent;
( () => {
    (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(AppComponent, [{
        type: Component2,
        args: [{
            selector: "app-root",
            standalone: true,
            imports: [IonicModule2, RouterModule],
            template: "<ion-app>\n  <ion-router-outlet></ion-router-outlet>\n</ion-app>"
        }]
    }], null, null);
}
)();
( () => {
    (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(AppComponent, {
        className: "AppComponent",
        filePath: "src/app/app.component.ts",
        lineNumber: 11
    });
}
)();
( () => {
    const id = "src%2Fapp%2Fapp.component.ts%40AppComponent";
    function AppComponent_HmrLoad(t) {
        import(/* @vite-ignore */
        __vite__injectQuery(i02.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')).then( (m) => m.default && i02.\u0275\u0275replaceMetadata(AppComponent, m.default, [i02, i12, i22], [IonicModule2, RouterModule, Component2], import.meta, id));
    }
    (typeof ngDevMode === "undefined" || ngDevMode) && AppComponent_HmrLoad(Date.now());
    (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && AppComponent_HmrLoad(d.timestamp)));
}
)();

// src/main.ts
import {importProvidersFrom} from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@angular_core.js?v=8d61a391";
import {HttpClientModule} from "/@fs/C:/Users/4567/cryptoApp/.angular/cache/20.3.27/app/vite/deps/@angular_common_http.js?v=8d61a391";
bootstrapApplication(AppComponent, {
    providers: [{
        provide: RouteReuseStrategy,
        useClass: IonicRouteStrategy
    }, provideIonicAngular(), provideRouter(routes, withPreloading(PreloadAllModules)), importProvidersFrom(HttpClientModule)]
});

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9tYWluLnRzIiwic3JjL2FwcC9ob21lL2hvbWUucGFnZS50cyIsInNyYy9hcHAvaG9tZS9ob21lLnBhZ2UuaHRtbCIsInNyYy9hcHAvYXBwLnJvdXRlcy50cyIsInNyYy9hcHAvYXBwLmNvbXBvbmVudC50cyIsInNyYy9hcHAvYXBwLmNvbXBvbmVudC5odG1sIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IGJvb3RzdHJhcEFwcGxpY2F0aW9uIH0gZnJvbSAnQGFuZ3VsYXIvcGxhdGZvcm0tYnJvd3Nlcic7XG5pbXBvcnQgeyBSb3V0ZVJldXNlU3RyYXRlZ3ksIHByb3ZpZGVSb3V0ZXIsIHdpdGhQcmVsb2FkaW5nLCBQcmVsb2FkQWxsTW9kdWxlcyB9IGZyb20gJ0Bhbmd1bGFyL3JvdXRlcic7XG5pbXBvcnQgeyBJb25pY1JvdXRlU3RyYXRlZ3ksIHByb3ZpZGVJb25pY0FuZ3VsYXIgfSBmcm9tICdAaW9uaWMvYW5ndWxhci9zdGFuZGFsb25lJztcblxuaW1wb3J0IHsgcm91dGVzIH0gZnJvbSAnLi9hcHAvYXBwLnJvdXRlcyc7XG5pbXBvcnQgeyBBcHBDb21wb25lbnQgfSBmcm9tICcuL2FwcC9hcHAuY29tcG9uZW50JztcblxuaW1wb3J0IHsgaW1wb3J0UHJvdmlkZXJzRnJvbSB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgSHR0cENsaWVudE1vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL2NvbW1vbi9odHRwJztcblxuYm9vdHN0cmFwQXBwbGljYXRpb24oQXBwQ29tcG9uZW50LCB7XG4gIHByb3ZpZGVyczogW1xuICAgIHsgcHJvdmlkZTogUm91dGVSZXVzZVN0cmF0ZWd5LCB1c2VDbGFzczogSW9uaWNSb3V0ZVN0cmF0ZWd5IH0sXG4gICAgcHJvdmlkZUlvbmljQW5ndWxhcigpLFxuICAgIHByb3ZpZGVSb3V0ZXIocm91dGVzLCB3aXRoUHJlbG9hZGluZyhQcmVsb2FkQWxsTW9kdWxlcykpLFxuICAgIGltcG9ydFByb3ZpZGVyc0Zyb20oSHR0cENsaWVudE1vZHVsZSlcbiAgXSxcbn0pOyIsImltcG9ydCB7IENvbXBvbmVudCwgT25Jbml0IH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5pbXBvcnQgeyBDb21tb25Nb2R1bGUgfSBmcm9tICdAYW5ndWxhci9jb21tb24nO1xuaW1wb3J0IHsgSW9uaWNNb2R1bGUgfSBmcm9tICdAaW9uaWMvYW5ndWxhcic7XG5pbXBvcnQgeyBIdHRwQ2xpZW50IH0gZnJvbSAnQGFuZ3VsYXIvY29tbW9uL2h0dHAnO1xuaW1wb3J0IHsgRm9ybXNNb2R1bGUgfSBmcm9tICdAYW5ndWxhci9mb3Jtcyc7XG5cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ2FwcC1ob21lJyxcbiAgdGVtcGxhdGVVcmw6ICcuL2hvbWUucGFnZS5odG1sJyxcbiAgc3R5bGVVcmxzOiBbJy4vaG9tZS5wYWdlLnNjc3MnXSxcbiAgc3RhbmRhbG9uZTogdHJ1ZSxcbiAgaW1wb3J0czogW0NvbW1vbk1vZHVsZSwgSW9uaWNNb2R1bGUsIEZvcm1zTW9kdWxlXVxufSlcbmV4cG9ydCBjbGFzcyBIb21lUGFnZSBpbXBsZW1lbnRzIE9uSW5pdCB7XG5cbiAgY3J5cHRvczogYW55W10gPSBbXTtcbiAgZmlsdGVyZWRDcnlwdG9zOiBhbnlbXSA9IFtdO1xuICBzZWFyY2hUZXh0OiBzdHJpbmcgPSAnJztcbiAgaXNMb2FkaW5nOiBib29sZWFuID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IocHJpdmF0ZSBodHRwOiBIdHRwQ2xpZW50KSB7fVxuXG4gIG5nT25Jbml0KCkge1xuICAgIHRoaXMubG9hZERhdGEoKTtcbiAgfVxuXG4gIC8vIPCflIQgQlVUVE9OIFJFRlJFU0hcbiAgbG9hZERhdGEoKSB7XG4gICAgdGhpcy5pc0xvYWRpbmcgPSB0cnVlO1xuXG4gICAgdGhpcy5odHRwLmdldCgnaHR0cHM6Ly9hcGkuY29pbmxvcmUubmV0L2FwaS90aWNrZXJzLycpXG4gICAgICAuc3Vic2NyaWJlKHtcbiAgICAgICAgbmV4dDogKHJlczogYW55KSA9PiB7XG4gICAgICAgICAgdGhpcy5jcnlwdG9zID0gcmVzLmRhdGEgfHwgW107XG4gICAgICAgICAgdGhpcy5maWx0ZXJlZENyeXB0b3MgPSB0aGlzLmNyeXB0b3M7XG4gICAgICAgICAgdGhpcy5pc0xvYWRpbmcgPSBmYWxzZTtcbiAgICAgICAgfSxcbiAgICAgICAgZXJyb3I6ICgpID0+IHtcbiAgICAgICAgICB0aGlzLmlzTG9hZGluZyA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgfVxuXG4gIGZpbHRlckRhdGEoKSB7XG4gICAgY29uc3QgdGV4dCA9IHRoaXMuc2VhcmNoVGV4dC50b0xvd2VyQ2FzZSgpO1xuXG4gICAgdGhpcy5maWx0ZXJlZENyeXB0b3MgPSB0aGlzLmNyeXB0b3MuZmlsdGVyKGMgPT5cbiAgICAgIGMubmFtZS50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKHRleHQpIHx8XG4gICAgICBjLnN5bWJvbC50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKHRleHQpXG4gICAgKTtcbiAgfVxuXG4gIGdldENvbG9yKGNoYW5nZTogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHBhcnNlRmxvYXQoY2hhbmdlKSA+PSAwID8gJ3N1Y2Nlc3MnIDogJ2Rhbmdlcic7XG4gIH1cblxuICBnZXRBcnJvdyhjaGFuZ2U6IHN0cmluZykge1xuICAgIHJldHVybiBwYXJzZUZsb2F0KGNoYW5nZSkgPj0gMCA/ICfilrInIDogJ+KWvCc7XG4gIH1cbn0iLCI8aW9uLWhlYWRlcj5cbiAgPGlvbi10b29sYmFyIGNvbG9yPVwiZGFya1wiPlxuICAgIDxpb24tdGl0bGU+Q3J5cHRvIE1hcmtldDwvaW9uLXRpdGxlPlxuXG4gICAgPCEtLSDwn5SEIFJFRlJFU0ggQlVUVE9OIC0tPlxuICAgIDxpb24tYnV0dG9ucyBzbG90PVwiZW5kXCI+XG4gICAgICA8aW9uLWJ1dHRvbiAoY2xpY2spPVwibG9hZERhdGEoKVwiPlxuICAgICAgICDwn5SEIFJlZnJlc2hcbiAgICAgIDwvaW9uLWJ1dHRvbj5cbiAgICA8L2lvbi1idXR0b25zPlxuXG4gIDwvaW9uLXRvb2xiYXI+XG48L2lvbi1oZWFkZXI+XG5cbjxpb24tY29udGVudCBjbGFzcz1cImlvbi1wYWRkaW5nXCI+XG5cbiAgPCEtLSBMT0FESU5HIC0tPlxuICA8aW9uLWl0ZW0gKm5nSWY9XCJpc0xvYWRpbmdcIj5cbiAgICA8aW9uLWxhYmVsPkxvYWRpbmcgZGF0YS4uLjwvaW9uLWxhYmVsPlxuICA8L2lvbi1pdGVtPlxuXG4gIDwhLS0gU0VBUkNIIC0tPlxuICA8aW9uLWl0ZW0+XG4gICAgPGlvbi1pbnB1dFxuICAgICAgcGxhY2Vob2xkZXI9XCJTZWFyY2ggY29pbiAoQlRDLCBFVEguLi4pXCJcbiAgICAgIFsobmdNb2RlbCldPVwic2VhcmNoVGV4dFwiXG4gICAgICAoaW9uSW5wdXQpPVwiZmlsdGVyRGF0YSgpXCI+XG4gICAgPC9pb24taW5wdXQ+XG4gIDwvaW9uLWl0ZW0+XG5cbiAgPCEtLSBMSVNUIC0tPlxuICA8aW9uLWxpc3Q+XG5cbiAgICA8aW9uLWl0ZW0gKm5nRm9yPVwibGV0IGNyeXB0byBvZiBmaWx0ZXJlZENyeXB0b3NcIj5cblxuICAgICAgPGlvbi1sYWJlbD5cbiAgICAgICAgPGgyPnt7IGNyeXB0by5yYW5rIH19LiB7eyBjcnlwdG8ubmFtZSB9fTwvaDI+XG4gICAgICAgIDxwPnt7IGNyeXB0by5zeW1ib2wgfX08L3A+XG5cbiAgICAgICAgPHA+XG4gICAgICAgICAgMjRoOlxuICAgICAgICAgIDxzcGFuIFtzdHlsZS5jb2xvcl09XCJnZXRDb2xvcihjcnlwdG8ucGVyY2VudF9jaGFuZ2VfMjRoKVwiPlxuICAgICAgICAgICAge3sgZ2V0QXJyb3coY3J5cHRvLnBlcmNlbnRfY2hhbmdlXzI0aCkgfX1cbiAgICAgICAgICAgIHt7IGNyeXB0by5wZXJjZW50X2NoYW5nZV8yNGggfX0lXG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICA8L3A+XG4gICAgICA8L2lvbi1sYWJlbD5cblxuICAgICAgPGlvbi1iYWRnZSBzbG90PVwiZW5kXCIgY29sb3I9XCJwcmltYXJ5XCI+XG4gICAgICAgICR7eyBjcnlwdG8ucHJpY2VfdXNkIH19XG4gICAgICA8L2lvbi1iYWRnZT5cblxuICAgIDwvaW9uLWl0ZW0+XG5cbiAgPC9pb24tbGlzdD5cblxuPC9pb24tY29udGVudD4iLCJpbXBvcnQgeyBSb3V0ZXMgfSBmcm9tICdAYW5ndWxhci9yb3V0ZXInO1xuaW1wb3J0IHsgSG9tZVBhZ2UgfSBmcm9tICcuL2hvbWUvaG9tZS5wYWdlJztcblxuZXhwb3J0IGNvbnN0IHJvdXRlczogUm91dGVzID0gW1xuICB7XG4gICAgcGF0aDogJycsXG4gICAgY29tcG9uZW50OiBIb21lUGFnZVxuICB9XG5dOyIsImltcG9ydCB7IENvbXBvbmVudCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgSW9uaWNNb2R1bGUgfSBmcm9tICdAaW9uaWMvYW5ndWxhcic7XG5pbXBvcnQgeyBSb3V0ZXJNb2R1bGUgfSBmcm9tICdAYW5ndWxhci9yb3V0ZXInO1xuXG5AQ29tcG9uZW50KHtcbiAgc2VsZWN0b3I6ICdhcHAtcm9vdCcsXG4gIHRlbXBsYXRlVXJsOiAnYXBwLmNvbXBvbmVudC5odG1sJyxcbiAgc3RhbmRhbG9uZTogdHJ1ZSxcbiAgaW1wb3J0czogW0lvbmljTW9kdWxlLCBSb3V0ZXJNb2R1bGVdXG59KVxuZXhwb3J0IGNsYXNzIEFwcENvbXBvbmVudCB7fSIsIjxpb24tYXBwPlxuICA8aW9uLXJvdXRlci1vdXRsZXQ+PC9pb24tcm91dGVyLW91dGxldD5cbjwvaW9uLWFwcD4iXSwibWFwcGluZ3MiOiI7QUFBQSxTQUFTLDRCQUE0QjtBQUNyQyxTQUFTLG9CQUFvQixlQUFlLGdCQUFnQix5QkFBeUI7QUFDckYsU0FBUyxvQkFBb0IsMkJBQTJCOzs7QUNGeEQsU0FBUyxpQkFBeUI7QUFDbEMsU0FBUyxvQkFBb0I7QUFDN0IsU0FBUyxtQkFBbUI7QUFFNUIsU0FBUyxtQkFBbUI7Ozs7Ozs7O0FDYTFCLElBQUEsNEJBQUEsR0FBQSxVQUFBLEVBQTRCLEdBQUEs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QSxhQUFBLG9CQUFBLGtCQUFBLG1CQUFBLG9CQUFBLG9CQUFBLGNBQUEsYUFBQSxtQkFBQSxnQkFBQSxhQUFBLG1CQUFBLG1CQUFBLGdCQUFBLGFBQUEsZUFBQSxxQkFBQSwyQkFBQSxxQkFBQSxvQkFBQSxjQUFBLG1CQUFBLGNBQUEsa0JBQUEseUJBQUEsZ0JBQUEscUJBQUEscUJBQUEsWUFBQSxrQkFBQSxnQkFBQSxzQkFBQSx1QkFBQSxvQkFBQSxlQUFBLG9CQUFBLHFCQUFBLHFCQUFBLGdCQUFBLGtCQUFBLFlBQUEsZUFBQSxrQkFBQSxhQUFBLGlCQUFBLGtCQUFBLGNBQUEsY0FBQSxlQUFBLGdCQUFBLGNBQUEsZ0JBQUEsMEJBQUEsMEJBQUEseUJBQUEsdUJBQUEsYUFBQSxxQkFBQSxtQkFBQSxZQUFBLHdCQUFBLGdDQUFBLHFCQUFBLHFCQUFFLGNBQVksa0JBQUEsZ0JBQUEsc0JBQUEsOEJBQUEsR0FBQSxlQUFBLEVBQUEsQ0FBQTtBQUUvQixJQUFPLGVBQVA7O2dGQUFPLGNBQVksQ0FBQTtVQU54QkQ7dUJBQ1csWUFBVSxZQUVSLE1BQUksU0FDUCxDQUFDQyxjQUFhLFlBQVksR0FBQyxVQUFBLG1FQUFBLENBQUE7Ozs7aUZBRXpCLGNBQVksRUFBQSxXQUFBLGdCQUFBLFVBQUEsNEJBQUEsWUFBQSxHQUFBLENBQUE7QUFBQSxHQUFBOzs7Ozs7OytEQUFaLGNBQVksRUFBQSxTQUFBLENBQUFDLEtBQUFDLEtBQUFDLEdBQUEsR0FBQSxDQUFBSCxjQUFBLGNBQUFELFVBQUEsR0FBQSxhQUFBLEVBQUEsQ0FBQTtFQUFBO0FBQUEsR0FBQSxPQUFBLGNBQUEsZUFBQSxjQUFBLHFCQUFBLEtBQUEsSUFBQSxDQUFBO0FBQUEsR0FBQSxPQUFBLGNBQUEsZUFBQSxlQUFBLFlBQUEsT0FBQSxZQUFBLElBQUEsR0FBQSw0QkFBQSxPQUFBLEVBQUEsT0FBQSxNQUFBLHFCQUFBLEVBQUEsU0FBQSxDQUFBO0FBQUEsR0FBQTs7O0FKSHpCLFNBQVMsMkJBQTJCO0FBQ3BDLFNBQVMsd0JBQXdCO0FBRWpDLHFCQUFxQixjQUFjO0VBQ2pDLFdBQVc7SUFDVCxFQUFFLFNBQVMsb0JBQW9CLFVBQVUsbUJBQWtCO0lBQzNELG9CQUFtQjtJQUNuQixjQUFjLFFBQVEsZUFBZSxpQkFBaUIsQ0FBQztJQUN2RCxvQkFBb0IsZ0JBQWdCOztDQUV2QzsiLCJuYW1lcyI6WyJDb21wb25lbnQiLCJJb25pY01vZHVsZSIsImkwIiwiaTEiLCJpMiJdfQ==
