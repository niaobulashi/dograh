import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

import { createWorkflowApiV1WorkflowCreateDefinitionPost } from '@/client/sdk.gen';
import { detailFromError } from '@/lib/apiError';
import { useAuth } from '@/lib/auth';
import logger from '@/lib/logger';
import { getRandomId } from '@/lib/utils';

const buildBlankWorkflowDefinition = (copy: { greeting: string; prompt: string; name: string }) => ({
    nodes: [
        {
            id: "1",
            type: "startCall",
            position: { x: 175, y: 60 },
            data: {
                greeting: copy.greeting,
                prompt: copy.prompt,
                name: copy.name,
                allow_interrupt: true,
                invalid: false,
                validationMessage: null,
                add_global_prompt: false,
                delayed_start: false,
                is_start: true,
                selected_through_edge: false,
                hovered_through_edge: false,
                extraction_enabled: false,
                selected: false,
                dragging: false,
            },
        },
    ],
    edges: [],
    viewport: { x: 808, y: 269, zoom: 0.75 },
});

/** Creates an agent from a one-node starter canvas and opens it in the editor. */
export function useCreateBlankWorkflow() {
    const t = useTranslations("Workflow");
    const router = useRouter();
    const { user, loading: authLoading, getAccessToken } = useAuth();
    const [isCreating, setIsCreating] = useState(false);
    // Creating needs a signed-in user; callers disable the action until then.
    const ready = !authLoading && Boolean(user);

    const createBlankWorkflow = async () => {
        if (isCreating || !ready) return;
        setIsCreating(true);

        try {
            const accessToken = await getAccessToken();
            const name = `Workflow-${getRandomId()}`;
            const response = await createWorkflowApiV1WorkflowCreateDefinitionPost({
                body: {
                    name,
                    workflow_definition: buildBlankWorkflowDefinition({
                        greeting: t("blankWorkflowGreeting"),
                        prompt: t("blankWorkflowPrompt"),
                        name: t("blankWorkflowStartNodeName"),
                    }) as unknown as { [key: string]: unknown },
                },
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                },
            });

            if (response.error || !response.data?.id) {
                toast.error(detailFromError(response.error, t("failedToCreateWorkflow")));
                return;
            }
            router.push(`/workflow/${response.data.id}`);
        } catch (err) {
            logger.error(`Error creating blank workflow: ${err}`);
            toast.error(t("failedToCreateWorkflow"));
        } finally {
            setIsCreating(false);
        }
    };

    return { createBlankWorkflow, isCreating, ready };
}
