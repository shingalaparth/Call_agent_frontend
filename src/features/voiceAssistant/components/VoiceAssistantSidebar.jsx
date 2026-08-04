import JsonTextareaField from "@/features/voiceAssistant/components/JsonTextareaField";
import PhoneInterface from "@/features/voiceAssistant/components/PhoneInterface";
import InputSchemaFields from "@/features/voiceAssistant/components/InputSchemaFields";
import WebInterface from "@/features/voiceAssistant/components/WebInterface";
import { VARIANT_TYPE } from "@/features/voiceAssistant/utils/constants";
import Toggle from "@/shared/components/Toggle";
import { Button } from "@/shared/ui/button";
import { safeParse } from "@/shared/utils/common";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { FiMonitor, FiSmartphone } from "react-icons/fi";

const options = [
    {
        id: "web",
        label: "Web",
        icon: <FiMonitor size={20} />,
    },
    {
        id: "phone",
        label: "Phone",
        icon: <FiSmartphone size={20} />,
    },
];

const VoiceAssistantSidebar = ({ assistantData, open, setOpen }) => {
    // const [selected, setSelected] = useState("web");
    const [filterValues, setFilterValues] = useState({});
    const [variablesJson, setVariablesJson] = useState("");
    const [metadataJson, setMetadataJson] = useState("");
    const [isCallActive, setIsCallActive] = useState(false);

    const isCustom = assistantData?.variant?.type === VARIANT_TYPE.custom;

    useEffect(() => {
        if (open && assistantData?.variant?.config?.inputSchema && isCustom) {
            const savedData = localStorage.getItem(assistantData._id);
            let parsedData = {};
            parsedData = savedData ? JSON.parse(savedData) : {};
            const initialValues = {};
            assistantData.variant.config.inputSchema.forEach((field) => {
                initialValues[field.name] = parsedData[field.name] || "";
            });
            setFilterValues(initialValues);
        }
    }, [open, assistantData]);

    if (!open || !assistantData) return null;

    const handleValuesChange = (key, value) => {
        setFilterValues((prev) => {
            const newValues = { ...prev, [key]: value };
            localStorage.setItem(assistantData._id, JSON.stringify(newValues));
            return newValues;
        });
    };

    return (
        <div className="fixed inset-0 z-[1000] bg-background/80 backdrop-blur-sm flex justify-end">
            <div className="w-full max-w-lg h-full bg-card border-l border-border flex flex-col shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-border bg-card">
                    <h2 className="text-xl font-semibold capitalize">
                        {assistantData?.name || "Assistant"}
                    </h2>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setOpen(false)}
                        className="hover:bg-muted rounded-full"
                    >
                        <X className="w-5 h-5" />
                    </Button>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col min-h-0">
                    {/* Toggle */}
                    {/* <div className="flex justify-center items-center p-3 sm:p-4 flex-shrink-0">
                        <Toggle
                            options={options}
                            selected={selected}
                            onToggle={setSelected}
                        />
                    </div> */}

                    {/* Additional Fields Area - Scrollable */}
                    {!isCallActive && (
                        <div className="flex-1 overflow-y-auto px-4 w-full">
                            <div className="px-1 py-4">
                                {isCustom ? (
                                    <InputSchemaFields
                                        inputSchema={
                                            assistantData?.variant?.config?.inputSchema
                                        }
                                        values={filterValues}
                                        onChange={handleValuesChange}
                                    />
                                ) : (
                                    <div className="flex flex-col gap-4">
                                        <JsonTextareaField
                                            label="Variables"
                                            value={variablesJson}
                                            onChange={setVariablesJson}
                                            placeholder='{"key": "value"}'
                                            minHeight="min-h-[200px]"
                                        />
                                        <JsonTextareaField
                                            label="Metadata"
                                            value={metadataJson}
                                            onChange={setMetadataJson}
                                            placeholder='{"language": "en"}'
                                            minHeight="min-h-[200px]"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Interface container - Flex interaction depends on active state */}
                    <div
                        className={`${
                            isCallActive ? "flex-1 min-h-0" : "flex-shrink-0"
                        } flex flex-col`}
                    >
                        {/* {selected === "web" && (
                            <WebInterface
                                data={assistantData}
                                additionalFields={
                                    assistantData?.variant?.config?.inputSchema
                                }
                                filterValues={filterValues}
                                onCallStateChange={setIsCallActive}
                            />
                        )} */}
                        {/* {selected === "phone" && ( */}
                        <PhoneInterface
                            assistantId={assistantData._id}
                            isCustomType={isCustom}
                            additionalFields={
                                isCustom
                                    ? assistantData?.variant?.config?.inputSchema
                                    : null
                            }
                            filterValues={isCustom ? filterValues : null}
                            variablesData={!isCustom ? safeParse(variablesJson) : null}
                            metadataData={!isCustom ? safeParse(metadataJson) : null}
                            onCallStateChange={setIsCallActive}
                        />
                        {/* )} */}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VoiceAssistantSidebar;
