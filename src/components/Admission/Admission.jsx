import AdmissionHero from './AdmissionHero'
import AdmissionIntro from './AdmissionIntro'
import AdmissionRequirements from './AdmissionRequirements'
import AdmissionSteps from './AdmissionSteps'
import AdmissionForm from './AdmissionForm'
import AdmissionFees from './AdmissionFees'
import AdmissionDates from './AdmissionDates'
import AdmissionFAQ from './AdmissionFAQ'
import AdmissionCTA from './AdmissionCTA'

const Admission = () => {
  return (
    <div>
      <AdmissionHero />
      <AdmissionIntro />
      <AdmissionRequirements />
      <AdmissionSteps />
      <AdmissionForm />
      <AdmissionFees />
      <AdmissionDates />
      <AdmissionFAQ />
      <AdmissionCTA />
    </div>
  )
}

export default Admission