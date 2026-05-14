import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Typography from '@mui/material/Typography';
import CustomButton from './CustomButton';


interface CustomStepperProps {
    steps: string[]
    currentStep:number
    handlePrev: () => void
    handleNext: () => void
    handleFinish:() => void
    children?: React.ReactNode
}

export default function CustomStepper(props: CustomStepperProps) {
    // let [currentStep, setCurrentStep] = React.useState<number>(0)
    let {currentStep, handlePrev, handleNext, handleFinish} = props

    const isStepFailed = (step: number) => {
        return step === 1;
    };

    return (
        <Box sx={{ width: '80%', margin: "1rem auto" }}>
            <Stepper activeStep={currentStep}>
                {props.steps.map((label, index) => {
                    const labelProps: {
                        optional?: React.ReactNode;
                        error?: boolean;
                    } = {};
                    // if (isStepFailed(index)) {
                    //     labelProps.optional = (
                    //         <Typography variant="caption" color="error">
                    //             Something error in fixture.
                    //         </Typography>
                    //     );
                    //     labelProps.error = true;
                    // }

                    return (
                        <Step key={label}>
                            <StepLabel {...labelProps}>{label}</StepLabel>
                        </Step>
                    );
                })}
            </Stepper>
            {
                props.children
            }
            <Box sx={{display: "flex", justifyContent: "space-evenly", alignItems: "center"}}>
                <CustomButton
                    tooltipText={currentStep == 0? "" : 'Click back prev step'}
                    buttonText={'Prev'}
                    handle={handlePrev}
                    variant={"contained"}
                    color={"primary"}
                    sx={{m: "0rem 0.5rem"}}
                    disabled={currentStep == 0} ></CustomButton>
                <CustomButton
                    tooltipText={currentStep === props.steps.length - 1 ? 'Click to complete the combination' : 'Click to next step'}
                    buttonText={currentStep === props.steps.length - 1 ? 'Finish' : 'Next'}
                    handle={currentStep === props.steps.length - 1 ? handleFinish : handleNext}
                    variant={"contained"}
                    color={"primary"}
                    sx={{m: "0rem 0.5rem"}} ></CustomButton>
            </Box>
        </Box>
    );
}
