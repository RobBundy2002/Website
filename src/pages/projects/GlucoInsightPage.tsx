import { ArchitectureDiagram } from '../../components/project/ArchitectureDiagram';
import { ProjectCTA } from '../../components/project/ProjectCTA';
import { ProjectScreenshot } from '../../components/project/ProjectScreenshot';
import { ProjectSection } from '../../components/project/ProjectSection';
import { Seo } from '../../components/ui/Seo';
import { getProject } from '../../data/projects';
import { ProjectLayout } from '../../layouts/ProjectLayout';

const project = getProject('glucoinsight')!;

export default function GlucoInsightPage() {
  return (
    <>
      <Seo
        title="GlucoInsight | Rob Bundy"
        description="GlucoInsight is a team-built CGM analytics and FHIR sharing platform with patient and clinician dashboards, glucose alerts, and a multi-service Docker architecture."
        path="/projects/glucoinsight"
        image={project.image}
      />
      <ProjectLayout project={project}>
        <ProjectSection title="Summary">
          <p>
            GlucoInsight is a team-built continuous glucose monitoring (CGM) platform for reviewing glucose,
            insulin, and carbohydrate records together. It brings patient tracking, clinician review, configurable
            alerts, time-based charts, and FHIR-based data exchange into one application.
          </p>
          <p>
            The project was developed for Georgia Tech&apos;s CS6440 Health Informatics course. Its dashboard
            screenshots use clearly labeled sample/demo records; they are not patient outcomes or clinical
            performance claims.
          </p>
        </ProjectSection>

        <ProjectSection title="My Contribution">
          <p>
            I built the Next.js frontend foundations and navigation, developed patient and clinician dashboard
            experiences, and implemented the glucose alert and trend-analysis views. I connected those screens
            to the project&apos;s APIs and helped shape demo flows that make the product inspectable without a
            clinical account.
          </p>
        </ProjectSection>

        <ProjectSection title="Project Team">
          <p>
            I collaborated with <strong>Reginald Belfort</strong>, <strong>Nicky Huynh</strong>, <strong>Chintan Patel</strong>,
            and <strong>Junhyuk Yoon</strong>. The team shared planning,
            implementation, integration, testing, and delivery across the frontend, backend, data ingestion,
            analytics, and infrastructure work.
          </p>
        </ProjectSection>

        <ProjectSection title="Product Workflows">
          <ul className="detail-list">
            <li>Patient charts combine glucose, insulin, and carbohydrate records with date filters, summary metrics, and time-in-range views.</li>
            <li>A daily timeline organizes readings and logged activity chronologically, with forms for adding entries and importing CGM files.</li>
            <li>Configurable low/high glucose rules surface relevant readings and let users inspect the events behind each alert.</li>
            <li>Analysis views compare periods and show data-supported trends with context about the underlying sample and its limits.</li>
            <li>A clinician-oriented view supports selecting a patient and reviewing their records, charts, and alerts.</li>
            <li>FHIR Bundle export provides a standards-based path for sharing records with provider systems.</li>
          </ul>
        </ProjectSection>

        <ProjectSection title="System Architecture">
          <ArchitectureDiagram
            title="Patient and clinician data path"
            nodes={['Next.js patient / clinician UI', 'FastAPI backend-for-frontend', 'HAPI FHIR R4 resources', 'PostgreSQL persistence']}
          />
          <ArchitectureDiagram
            title="Data ingestion and alerting path"
            nodes={['CGM file or source data', 'Python FastAPI ingestion service', 'FHIR Observation records', 'Rules engine', 'Dashboard and alert views']}
          />
          <p>
            The application runs as a set of Docker Compose services: a Next.js frontend, FastAPI backend-for-frontend,
            separate ingestion and rules services, HAPI FHIR R4, and PostgreSQL. The browser uses the frontend&apos;s
            same-origin API routes; backend services read and write normalized FHIR resources instead of making the
            interface depend on a particular CGM vendor&apos;s storage format.
          </p>
          <p>
            A USDA FoodData Central lookup supports nutrition search. The rules service evaluates glucose records
            against configured thresholds and writes alert information that the application can display alongside
            the readings it refers to.
          </p>
        </ProjectSection>

        <ProjectSection title="Screenshots">
          <p>These interface captures use the project&apos;s sample/demo records.</p>
          <div className="screenshot-grid">
            <ProjectScreenshot
              src="/Website/assets/projects/glucoinsight/patient-charts.png"
              alt="Patient glucose overview with summary cards, time-in-range percentages, and a glucose chart"
              caption="Patient charts combine range summaries with glucose, insulin, and carbohydrate measurements."
            />
            <ProjectScreenshot
              src="/Website/assets/projects/glucoinsight/patient-analysis.png"
              alt="Patient alerts and trends view with lifestyle analysis and low and high glucose flags"
              caption="Analysis view connects configurable glucose flags with transparent trend context."
            />
            <ProjectScreenshot
              src="/Website/assets/projects/glucoinsight/patient-timeline.png"
              alt="Patient activity timeline grouping glucose, insulin, and carbohydrate records by date"
              caption="Timeline view organizes a day&apos;s readings and logged activity in sequence."
            />
            <ProjectScreenshot
              src="/Website/assets/projects/glucoinsight/clinician-overview.png"
              alt="Clinician patient review dashboard with patient selection, summary cards, and glucose chart"
              caption="Clinician view supports patient selection and review of the same core data."
            />
            <ProjectScreenshot
              src="/Website/assets/projects/glucoinsight/clinician-alerts.png"
              alt="Clinician alerts and trends view showing patient glucose flags"
              caption="Alert details remain available in the clinician review workflow."
            />
            <ProjectScreenshot
              src="/Website/assets/projects/glucoinsight/patient-mobile.png"
              alt="Mobile patient glucose overview with responsive summary cards and range information"
              caption="Responsive mobile view keeps key glucose summaries available on a narrow screen."
            />
          </div>
        </ProjectSection>

        <ProjectSection title="Infrastructure, Testing & Delivery">
          <p>
            Docker Compose starts the full local stack, including PostgreSQL and the HAPI FHIR server. The repository
            includes setup and usage guides, service health checks, and CI workflows for verifying the application.
            A GitHub Actions workflow coordinates Railway deployment and teardown for the multi-service environment.
          </p>
        </ProjectSection>

        <ProjectSection title="Design Constraints">
          <p>
            Health data needs to stay interpretable and carefully scoped. GlucoInsight presents configurable flags
            and descriptive patterns rather than diagnosing a condition or prescribing treatment. Study-derived
            lifestyle context identifies sample sizes and limitations and directs users to discuss recurring patterns
            with their care team.
          </p>
        </ProjectSection>

        <ProjectSection title="Project Context">
          <p>
            GlucoInsight demonstrates collaborative work across a data pipeline and full-stack healthcare interface:
            transforming CGM records into FHIR resources, serving them through a backend API, and presenting useful
            patient and clinician workflows over a containerized service stack.
          </p>
          <ProjectCTA project={project} />
        </ProjectSection>
      </ProjectLayout>
    </>
  );
}
