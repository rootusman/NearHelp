import React, {useState} from 'react';
import DocumentCard from '../components/DocumentCard';
import InfoNote from '../components/InfoNote';
import ProviderSetupLayout from '../components/ProviderSetupLayout';
import {PhotoItem} from '../hooks/usePhotoUploads';
import {IdentityDocuments} from '../hooks/useProviderAccount';

type Props = {
  onBack: () => void;
  onSkip: () => void;
  onSubmit: (documents: IdentityDocuments) => void;
};

const ProviderIdentityScreen = ({onBack, onSkip, onSubmit}: Props) => {
  const [front, setFront] = useState<PhotoItem[]>([]);
  const [back, setBack] = useState<PhotoItem[]>([]);
  const [certificate, setCertificate] = useState<PhotoItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    if (front.length === 0 || back.length === 0) {
      setError('Add both sides of your ID card');
      return;
    }
    if ([...front, ...back, ...certificate].some(d => d.status !== 'uploaded')) {
      setError('Please wait for the uploads to finish, or retry failed ones');
      return;
    }
    onSubmit({front, back, certificate});
  };

  return (
    <ProviderSetupLayout
      step={4}
      label="Identity"
      title="Verify your identity"
      subtitle="Upload your documents to get the Verified Provider badge and start getting leads."
      buttonLabel="Submit for review"
      error={error}
      onBack={onBack}
      onSkip={onSkip}
      onNext={handleSubmit}>
      <DocumentCard
        draftKey="provider.identity.front"
        icon="idCard"
        title="ID card (Front)"
        description="Government-issued ID or CNIC"
        onChange={setFront}
      />
      <DocumentCard
        draftKey="provider.identity.back"
        icon="idCard"
        title="ID card (Back)"
        description="Reverse side with barcode & address"
        onChange={setBack}
      />
      <DocumentCard
        draftKey="provider.identity.certificate"
        icon="fileText"
        title="Trade certificate"
        description="Optional. A photo of your technical certification"
        onChange={setCertificate}
      />
      <InfoNote
        icon="lock"
        title="Data security"
        text="Your documents are only used for identity vetting. Never shared with customers."
      />
    </ProviderSetupLayout>
  );
};

export default ProviderIdentityScreen;
