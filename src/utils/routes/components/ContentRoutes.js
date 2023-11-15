import React from 'react';
import { content } from 'utils/routes/routesStore';
import RouteWithChild from '../RouteWithChild';

const assets = {
    title:'Контент',
    mainUrl:'content',
    subUrl:'collectiondata',
}

const Content = () => <RouteWithChild data={content} assets={assets} />;

export default Content;