import React from 'react';
import './App.css';
import { createProfile, Profile, getBannerFromProfile, setBannerOnProfile } from './models/profile';
import { BannerSummon, getLastPity } from './models/bannerSummon';
import { ProfileManager } from './components/ProfileManager';
import { BannerManager } from './components/BannerManager';
import { CurrentBanner } from './components/CurrentBanner';
import { DataControls } from './components/DataControls';
import { Banner } from './components/Banner';

function App() {
  // load profiles from local storage
  const [profiles, setProfiles] = React.useState<Profile[]>(() => {
    const storedProfiles = localStorage.getItem('profiles');
    return storedProfiles ? JSON.parse(storedProfiles) : [];
  });

  // save profiles to local storage whenever they change
  React.useEffect(() => {
    localStorage.setItem('profiles', JSON.stringify(profiles));
  }, [profiles]);

  // active profile
  const [activeProfile, setActiveProfile] = React.useState<Profile | null>(null);

  // current banner
  const [currentBannerPulls, setCurrentBannerPulls] = React.useState<BannerSummon[] | null>(null);
  const [selectedBannerType, setSelectedBannerType] = React.useState('');
  const [currentBanner, setCurrentBanner] = React.useState<Banner | null>(null);

  // search profiles by name
  const getProfileByName = (name: string): Profile | undefined => {
    return profiles.find(profile => profile.name === name);
  }

  const [profileNamePlaceHolder, setProfileNamePlaceHolder] = React.useState('');

  const addProfile = () => {
    if (!profileNamePlaceHolder) {
      return;
    }

    const existingProfile = getProfileByName(profileNamePlaceHolder);
    if (existingProfile) {
      setActiveProfile(existingProfile);
      setSelectedBannerType('');
      setCurrentBannerPulls(null);
    } else {
      const newProfile = createProfile(profileNamePlaceHolder);
      setProfiles(previousProfiles => [...previousProfiles, newProfile]);
      setActiveProfile(newProfile);
      setSelectedBannerType('');
      setCurrentBannerPulls(null);
    }
    setProfileNamePlaceHolder('');
  };

  // for adding new summon
  const [newSummonPlaceholderID, setNewSummonPlaceHolderID] = React.useState('');

  const addSummon = (summonIDText: string) => {
    if (!activeProfile || !selectedBannerType || !summonIDText) {
      return;
    }

    const summonID = parseInt(summonIDText, 10);
    if (!Number.isFinite(summonID)) {
      return;
    }

    const currentRarity = summonID > 90 ? 5 : 4; // temp. will probably need a lookup for the real thing

    const isFocusUnit = currentBanner !== null
      && (summonID === currentBanner.focus5Unit || currentBanner.focus4Units.includes(summonID));
    
    const lastPity = isFocusUnit
      ? -1
      : currentBannerPulls && currentBannerPulls.length > 0
        ? getLastPity(currentBannerPulls, currentRarity)
        : 0;

    const pityRateForOtherRarity = (currentRarity === 4 ? getLastPity(currentBannerPulls || [], 5) : getLastPity(currentBannerPulls || [], 4));

    const newSummon: BannerSummon = {
      time: new Date(),
      banner_id: currentBanner ? currentBanner.id : 0,
      id: summonID,
      rarity: currentRarity,
      pity4star: (currentRarity === 4 ? lastPity + 1 : pityRateForOtherRarity + 1),
      pity5star: (currentRarity === 5 ? lastPity + 1 : pityRateForOtherRarity + 1),
    };

    const updatedBanner = [...(currentBannerPulls || []), newSummon];
    const updatedProfile = setBannerOnProfile(activeProfile, selectedBannerType, updatedBanner);

    setCurrentBannerPulls(updatedBanner);
    setActiveProfile(updatedProfile);
    setProfiles(profiles.map(profile =>
      profile.name === updatedProfile.name ? updatedProfile : profile
    ));
    setNewSummonPlaceHolderID('');
  };

  // export all profile to JSON
  function exportData() {
    const dataStr = JSON.stringify(profiles, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const a = document.createElement('a');
    a.href = url;
    const now = new Date().toLocaleString().replace(/[^\w\s]/gi, '_').replace(/\s+/g, '_');
    a.download = `Silver_Palace_Shot_Tracker_${now}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // import all profile from JSON
  function importData(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedProfiles: Profile[] = JSON.parse(e.target?.result as string);
        setProfiles(importedProfiles);
        setActiveProfile(null);
        setSelectedBannerType('');
        setCurrentBannerPulls(null);
      } catch (error) {
        console.error('Error importing profiles:', error);
      }
    };
    reader.readAsText(file);
  }

  // clear local storage
  function clearData() {
    localStorage.removeItem('profiles');
    setProfiles([]);
    setActiveProfile(null);
    setSelectedBannerType('');
    setCurrentBannerPulls(null);
  }

  return (
    <div className="App">
      <ProfileManager
        profiles={profiles}
        activeProfile={activeProfile}
        profileName={profileNamePlaceHolder}
        onProfileNameChange={setProfileNamePlaceHolder}
        onProfileSelect={(name) => {
          const profile = getProfileByName(name);
          setActiveProfile(profile || null);
          setSelectedBannerType('');
          setCurrentBannerPulls(null);
        }}
        onAddProfile={addProfile}
      />

      <BannerManager
        summonId={newSummonPlaceholderID}
        selectedBannerType={selectedBannerType}
        currentBanner={currentBanner}
        currentBannerPulls={currentBannerPulls}
        onSummonIdChange={setNewSummonPlaceHolderID}
        onAddSummon={() => addSummon(newSummonPlaceholderID)}
        onBannerTypeChange={(bannerType) => {
          setSelectedBannerType(bannerType);
          setCurrentBannerPulls(activeProfile && bannerType
            ? getBannerFromProfile(activeProfile, bannerType)
            : null);
        }}
        onBannerChange={(selectedBanner) => {
          setCurrentBanner(selectedBanner);
        }}
      />

      <DataControls
        onExport={exportData}
        onImport={importData}
        onClear={clearData}
      />

      <p />
      <CurrentBanner summons={currentBannerPulls} />
    </div>
  );
}

export default App;
