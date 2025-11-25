import React, { useState } from 'react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { Trash2, Mail } from 'lucide-react';

export default function Team() {
  const [members, setMembers] = useState([
    { id: 1, name: 'You', email: 'user@example.com', role: 'Admin', joined: '2024-01-15' },
    { id: 2, name: 'John Doe', email: 'john@example.com', role: 'Member', joined: '2024-03-02' },
  ]);

  const [showInvite, setShowInvite] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');

  const handleInvite = () => {
    if (!inviteEmail) return;
    // replace alert with real API call later
    alert(`Invite sent to ${inviteEmail}`);
    setInviteEmail('');
    setShowInvite(false);
  };

  const handleRemove = (id) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const handleRoleChange = (id, newRole) => {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, role: newRole } : m)));
  };

  return (
    <div className="container mx-auto px-6 py-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Team Members</h1>
          <Button onClick={() => setShowInvite((s) => !s)}>
            {showInvite ? 'Cancel' : 'Invite Member'}
          </Button>
        </div>

        {showInvite && (
          <Card className="p-6 mb-8">
            <div className="space-y-4">
              <Input
                label="Email"
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="colleague@example.com"
                icon={<Mail className="w-5 h-5" />}
                name="inviteEmail"
              />
              <div className="flex gap-3">
                <Button fullWidth onClick={handleInvite}>
                  Send Invite
                </Button>
                <Button variant="outline" onClick={() => setInviteEmail('')}>
                  Clear
                </Button>
              </div>
            </div>
          </Card>
        )}

        <Card className="p-8">
          <div className="space-y-4">
            {members.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between gap-4 p-3 rounded-lg border border-gray-100 dark:border-gray-800"
              >
                <div>
                  <p className="font-medium">{member.name}</p>
                  <p className="text-sm text-gray-500">{member.email}</p>
                  <p className="text-xs text-gray-400 mt-1">Joined {member.joined}</p>
                </div>

                <div className="flex items-center gap-3">
                  <label className="sr-only" htmlFor={`role-${member.id}`}>
                    Role for {member.name}
                  </label>
                  <select
                    id={`role-${member.id}`}
                    value={member.role}
                    onChange={(e) => handleRoleChange(member.id, e.target.value)}
                    className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800"
                  >
                    <option>Member</option>
                    <option>Admin</option>
                  </select>

                  {member.id !== 1 && (
                    <button
                      onClick={() => handleRemove(member.id)}
                      type="button"
                      aria-label={`Remove ${member.name}`}
                      className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 rounded"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
