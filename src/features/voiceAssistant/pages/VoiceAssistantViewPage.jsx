import JsonTextareaField from "@/features/voiceAssistant/components/JsonTextareaField";
import PhoneInterface from "@/features/voiceAssistant/components/PhoneInterface";
import InputSchemaFields from "@/features/voiceAssistant/components/InputSchemaFields";
import WebInterface from "@/features/voiceAssistant/components/WebInterface";
import { useUpdateVoiceAssistantForm } from "@/features/voiceAssistant/hooks/useUpdateVoiceAssistantForm";
import { fetchAssistantById } from "@/features/voiceAssistant/store/voiceAssistantSlice";
import { VARIANT_TYPE } from "@/features/voiceAssistant/utils/constants";
import Toggle from "@/shared/components/Toggle";
import { safeParse } from "@/shared/utils/common";
import { useEffect, useState } from "react";
import { FiMonitor, FiSmartphone } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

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

const VoiceAssistantView = () => {
    const dispatch = useDispatch();
    const params = useParams();

    // const [selected, setSelected] = useState("web");
    const [filterValues, setFilterValues] = useState({});
    const [variablesJson, setVariablesJson] = useState("");
    const [metadataJson, setMetadataJson] = useState("");
    const [isCallActive, setIsCallActive] = useState(false);
    const { voiceAssistant } = useSelector((state) => state.voiceAssistant);
    const { formData } = useUpdateVoiceAssistantForm(voiceAssistant?.data);

    const isCustom = voiceAssistant?.data?.variant?.type === VARIANT_TYPE.custom;

    useEffect(() => {
        if (voiceAssistant?.data?.variant?.config?.inputSchema && isCustom) {
            const initialValues = {};
            voiceAssistant.data.variant.config.inputSchema.forEach((field) => {
                initialValues[field.name] = "";
            });
            setFilterValues(initialValues);
        }
    }, [voiceAssistant]);

    useEffect(() => {
        // Set Session
        params?.organization &&
            localStorage.setItem("organization", params?.organization);
        params?.workspace &&
            localStorage.setItem("workspace", params?.workspace);

        // Get Assistant Details
        dispatch(fetchAssistantById(params?.assistant));
    }, [dispatch, params]);

    const handleFilterChange = (key, value) => {
        setFilterValues((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    // Show loading state while fetching config
    if (voiceAssistant?.loading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="text-foreground">Loading configuration...</div>
            </div>
        );
    }

    if (!params || !formData) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="text-foreground">
                    Invalid or missing configuration
                </div>
            </div>
        );
    }

    return (
        <div className="h-screen flex flex-col bg-background p-4 overflow-hidden">
            <div className="mb-5 flex justify-center items-center gap-2 px-4 py-2">
                <h1 className="text-5xl font-bold text-foreground text-center">
                    Voice <span className="highlights">Agents</span>
                </h1>
            </div>
            <div className="max-w-xl mx-auto w-full flex-1 min-h-0 flex flex-col">
                {formData?.name && (
                    <div className="text-xl font-semibold text-foreground/80 mb-2">
                        {formData.name}
                    </div>
                )}
                <div className="bg-card/5 backdrop-blur-sm border border-border rounded-xl flex-1 min-h-0 flex flex-col">
                    {/* Voice Header */}
                    {/* <div className="flex flex-col justify-center items-center flex-shrink-0 border-b border-border/40 w-full">
            <div className="p-3 sm:p-4 w-full">
              <Toggle
                options={options}
                selected={selected}
                onToggle={(id) => setSelected(id)}
              />
            </div>
          </div> */}

                    {!isCallActive && (
                        <div className="flex-1 overflow-y-auto px-4 w-full">
                            <div className="px-1 py-4 max-w-2xl mx-auto">
                                {isCustom ? (
                                    <InputSchemaFields
                                        inputSchema={
                                            voiceAssistant.data.variant.config.inputSchema
                                        }
                                        values={filterValues}
                                        onChange={handleFilterChange}
                                    />
                                ) : (
                                    <div className="flex flex-col gap-4">
                                        <JsonTextareaField
                                            label="Variables"
                                            value={variablesJson}
                                            onChange={setVariablesJson}
                                            placeholder='{"key": "value"}'
                                        />
                                        <JsonTextareaField
                                            label="Metadata"
                                            value={metadataJson}
                                            onChange={setMetadataJson}
                                            placeholder='{"language": "en"}'
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Interface Container */}
                    <div
                        className={`${
                            isCallActive ? "flex-1 min-h-0" : "flex-shrink-0"
                        } overflow-hidden`}
                    >
                        <div className="h-full p-3 sm:p-6">
                            {/* {selected === "web" && (
                                <WebInterface
                                    data={assistant?.data}
                                    additionalFields={
                                        voiceAssistant.data.variant.config.inputSchema
                                    }
                                    filterValues={filterValues}
                                    onCallStateChange={setIsCallActive}
                                />
                            )} */}
                            {/* {selected === "phone" && ( */}
                            <PhoneInterface
                                assistantId={formData?._id}
                                isCustomType={isCustom}
                                additionalFields={
                                    isCustom
                                        ? voiceAssistant?.data?.variant?.config?.inputSchema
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
        </div>
    );
};

export default VoiceAssistantView;
