import React from 'react';
import MainLayout from '@components/layout/MainLayout';
import PrivacyPolicy from '@components/PrivacyPolicy';
import Title from '@components/common/Title';

const PrivacyPolicyPage = () => {
  return (
    <MainLayout>
      <div>
        <Title text="Privacy Policy" />
        <PrivacyPolicy />
      </div>
    </MainLayout>
  );
};

export default PrivacyPolicyPage; 