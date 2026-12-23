/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MotionConfig } from 'framer-motion';
import { RouterProvider, useRouter } from './aurel/router';
import { AurelApp } from './aurel/AurelApp';
import { AgencyHome } from './agency/AgencyHome';

const RootSwitch: React.FC = () => {
  const { pathname } = useRouter();
  const isAurelRoute = pathname === '/demo/aurel' || pathname.startsWith('/demo/aurel/');
  return isAurelRoute ? <AurelApp /> : <AgencyHome />;
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <RootSwitch />
      </RouterProvider>
    </MotionConfig>
  );
}
