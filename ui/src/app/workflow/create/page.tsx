"use client";

<<<<<<< HEAD
=======
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';

import { createWorkflowFromTemplateApiV1WorkflowCreateTemplatePost } from '@/client/sdk.gen';
>>>>>>> 5724a3ed (fix(ui): 修复 next build 类型检查与 lint 阻断，确保 docker 构建通过)
import { PageShell } from '@/components/layout/PageShell';
import { WorkflowBuilder } from '@/components/workflow-builder/WorkflowBuilder';

export default function CreateWorkflowPage() {
    return <PageShell className="flex min-h-[calc(100vh-80px)] max-w-[1500px] flex-col py-6 md:px-8">
        <WorkflowBuilder />
    </PageShell>;
}
