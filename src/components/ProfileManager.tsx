import React from 'react';
import { Profile } from '../models/profile';

interface ProfileManagerProps {
  profiles: Profile[];
  activeProfile: Profile | null;
  profileName: string;
  onProfileNameChange: (name: string) => void;
  onProfileSelect: (name: string) => void;
  onAddProfile: () => void;
}

export function ProfileManager({
  profiles,
  activeProfile,
  profileName,
  onProfileNameChange,
  onProfileSelect,
  onAddProfile,
}: ProfileManagerProps) {
  return (
    <>
      <p>Active Profile: {activeProfile ? activeProfile.name : 'None'}</p>
      <p>{profiles.length} profile(s)</p>

      <select
        value={activeProfile?.name || ''}
        onChange={(event) => onProfileSelect(event.target.value)}
      >
        <option value="">Select Profile</option>
        {profiles.map((profile) => (
          <option key={profile.name} value={profile.name}>
            {profile.name}
          </option>
        ))}
      </select>

      <p />

      <input
        type="text"
        placeholder="Enter profile name"
        value={profileName}
        onChange={(event) => onProfileNameChange(event.target.value)}
      />

      <button type="button" onClick={onAddProfile}>
        Add Profile
      </button>
    </>
  );
}
