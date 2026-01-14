import { Routes } from '@angular/router';
import { Signalslab } from './signalslab/signalslab';
import {Rxjslab} from './rxjs/rxjs'
import { Formslab } from './forms-lab/forms-lab';
import { StatePlayground } from './state-playground/state-playground';
import { DirectivesLab } from './directives-lab/directives-lab';
import { Notfound } from './notfound/notfound';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'signals',
        pathMatch:'full'
    }
    ,{
        path:'signals',
        component:Signalslab
    },
    {
        path:'rxjslab',
        component:Rxjslab

    },
    {
         path: 'forms', 
         component:Formslab

    },
    {
        path:'state',
        component:StatePlayground
    },
    {
        path:'directives',
        component:DirectivesLab
    },
    { 
        path: '**', 
        component:Notfound
    }
];
