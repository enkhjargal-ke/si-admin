import React from 'react';
import { content } from 'utils/routes/routesStore';
import RouteWithChild from '../RouteWithChild';

const Content = () => <RouteWithChild data={content} isContent />;

export default Content;