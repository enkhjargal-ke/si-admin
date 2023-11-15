import React from 'react';
import { forms } from 'utils/routes/routesStore';
import RouteWithChild from '../RouteWithChild';

const assets = {
    title:'Форм',
    mainUrl:'form',
    subUrl:'formtype',
}

const FormRoutes = () => <RouteWithChild data={forms} assets={assets} />;

export default FormRoutes;
