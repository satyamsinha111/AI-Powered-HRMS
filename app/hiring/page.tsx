'use client';

import { useState } from 'react';
import Table from '@/components/Table';
import Badge from '@/components/Badge';
import Modal from '@/components/Modal';
import Button from '@/components/Button';
import { resumes } from '@/data/resumes';
import { Resume } from '@/types';

export default function HiringPage() {
  const [selectedResume, setSelectedResume] = useState<Resume | null>(null);

  const recommendationLabels = {
    strong_hire: 'STRONG HIRE',
    hire: 'HIRE',
    maybe: 'MAYBE',
    no_hire: 'NO HIRE',
  };

  const recommendationVariants = {
    strong_hire: 'success' as const,
    hire: 'success' as const,
    maybe: 'warning' as const,
    no_hire: 'error' as const,
  };

  return (
    <div className="p-12 max-w-[1400px] mx-auto">
      <div className="mb-12">
        <h1 className="text-2xl font-medium text-neutral-900">Hiring</h1>
        <p className="text-sm text-neutral-500 mt-2">Review candidate applications</p>
      </div>

      <Table
        columns={[
          { key: 'candidateName', header: 'Candidate Name' },
          { key: 'role', header: 'Role' },
          { key: 'experience', header: 'Experience' },
          { 
            key: 'aiScore', 
            header: 'AI Score',
            render: (row) => `${row.aiScore}/10`
          },
          {
            key: 'recommendation',
            header: 'Recommendation',
            render: (row) => (
              <Badge variant={recommendationVariants[row.recommendation]}>
                {recommendationLabels[row.recommendation]}
              </Badge>
            ),
          },
          { key: 'uploadedOn', header: 'Uploaded' },
        ]}
        data={resumes}
        onRowClick={(resume) => setSelectedResume(resume)}
      />

      {selectedResume && (
        <ResumeReviewModal
          resume={selectedResume}
          onClose={() => setSelectedResume(null)}
        />
      )}
    </div>
  );
}

function ResumeReviewModal({
  resume,
  onClose,
}: {
  resume: Resume;
  onClose: () => void;
}) {
  const recommendationLabels = {
    strong_hire: 'Strong Hire',
    hire: 'Hire',
    maybe: 'Maybe',
    no_hire: 'No Hire',
  };

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title="Resume Review"
      footer={
        <div className="flex gap-3 justify-end">
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </div>
      }
    >
      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-medium mb-2">{resume.candidateName}</h3>
          <p className="text-sm text-neutral-600">{resume.role}</p>
          <p className="text-xs text-neutral-500 mt-1">{resume.experience} experience</p>
        </div>

        <div>
          <label className="block text-xs text-neutral-500 mb-2">Contact</label>
          <p className="text-sm text-neutral-900">{resume.email}</p>
          <p className="text-sm text-neutral-900 mt-1">{resume.phone}</p>
        </div>

        <div className="pt-6 border-t border-neutral-100">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-sm font-medium">AI Analysis</h4>
            <div className="text-2xl font-light text-neutral-900">{resume.aiScore}<span className="text-sm text-neutral-400">/10</span></div>
          </div>

          <div className="mb-6">
            <h5 className="text-xs text-neutral-500 mb-3">Strengths</h5>
            <ul className="space-y-2">
              {resume.strengths.map((strength, index) => (
                <li key={index} className="text-sm text-neutral-900 pl-4 relative before:content-['•'] before:absolute before:left-0 leading-relaxed">
                  {strength}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <h5 className="text-xs text-neutral-500 mb-3">Concerns</h5>
            <ul className="space-y-2">
              {resume.concerns.map((concern, index) => (
                <li key={index} className="text-sm text-neutral-900 pl-4 relative before:content-['•'] before:absolute before:left-0 leading-relaxed">
                  {concern}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-xs text-neutral-500 mb-3">Recommendation</h5>
            <p className="text-sm font-medium text-neutral-900">{recommendationLabels[resume.recommendation]}</p>
          </div>
        </div>
      </div>
    </Modal>
  );
}
