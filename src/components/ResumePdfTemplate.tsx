import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import type { ResumeData } from "../types";

const styles = StyleSheet.create({
  page: {
    fontSize: 11,
    paddingTop: 32,
    paddingHorizontal: 40,
    paddingBottom: 40,
    lineHeight: 1.3,
    color: "#222",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 12,
  },
  nameBlock: {
    flexDirection: "column",
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0D3B66",
    marginBottom: 10,
  },
  titleRow: {
    fontSize: 11,
    color: "#4B5563",
    marginTop: 4,
  },
  contact: {
    textAlign: "right",
    fontSize: 10,
    color: "#4B5563",
  },
  divider: {
    height: 2,
    backgroundColor: "#E6EEF8",
    marginVertical: 12,
    borderRadius: 1,
  },
  twoCol: {
    flexDirection: "row",
    gap: 12,
  },
  leftCol: {
    width: "65%",
    paddingRight: 8,
  },
  rightCol: {
    width: "35%",
    paddingLeft: 8,
    borderLeftWidth: 1,
    borderLeftColor: "#F0F4F8",
  },
  section: {
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0D3B66",
    marginBottom: 6,
  },
  summaryText: {
    fontSize: 11,
    color: "#333",
  },
  job: {
    marginBottom: 8,
  },
  jobHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },
  jobTitle: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#0D3B66",
  },
  jobMeta: {
    fontSize: 10,
    color: "#6B7280",
  },
  jobDesc: {
    fontSize: 10.5,
    color: "#333",
    marginTop: 4,
  },
  eduItem: {
    marginBottom: 6,
  },
  eduSchool: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#0D3B66",
  },
  eduMeta: {
    fontSize: 10,
    color: "#6B7280",
  },
  skillsList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  skillPill: {
    backgroundColor: "#F1F5F9",
    color: "#0D3B66",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    fontSize: 10,
    marginRight: 6,
    marginBottom: 6,
  },
  smallMuted: {
    fontSize: 9.5,
    color: "#6B7280",
  },
});

const formatRange = (start: string, end: string) => {
  if (!start && !end) return "";

  const formattedStart = new Intl.DateTimeFormat().format(new Date(start));
  const formattedEnd = new Intl.DateTimeFormat().format(new Date(end));
  return `${formattedStart} — ${formattedEnd}`;
};

type ResumePdfTemplateProps = {
  resume: ResumeData;
};

export const ResumePdfTemplate = ({ resume }: ResumePdfTemplateProps) => {
  const fullName = `${resume.firstName} ${resume.lastName}`;
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.nameBlock}>
            <Text style={styles.name}>{fullName}</Text>
            <Text style={styles.titleRow}>{resume.summary}</Text>
          </View>

          <View style={styles.contact}>
            <Text>{resume.email}</Text>
            {resume.phone ? <Text>{resume.phone}</Text> : null}
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.twoCol}>
          {/* Left column: Experience, Education */}
          <View style={styles.leftCol}>
            <View style={[styles.section]}>
              <Text style={styles.sectionTitle}>Experience</Text>
              {resume.experience && resume.experience.length > 0 ? (
                resume.experience.map((job) => (
                  <View key={job.id} style={styles.job}>
                    <View style={styles.jobHeader}>
                      <Text style={styles.jobTitle}>
                        {job.title} —{" "}
                        <Text style={{ fontWeight: "normal" }}>
                          {job.company}
                        </Text>
                      </Text>
                      <Text style={styles.jobMeta}>
                        {formatRange(job.start, job.end)}
                      </Text>
                    </View>
                    {job.description ? (
                      <Text style={styles.jobDesc}>{job.description}</Text>
                    ) : null}
                  </View>
                ))
              ) : (
                <Text style={styles.smallMuted}>
                  No work experience provided.
                </Text>
              )}
            </View>

            <View style={[styles.section]}>
              <Text style={styles.sectionTitle}>Education</Text>
              {resume.education && resume.education.length > 0 ? (
                resume.education.map((edu) => (
                  <View key={edu.id} style={styles.eduItem}>
                    <View style={styles.jobHeader}>
                      <Text style={styles.eduSchool}>
                        {edu.degree} —{" "}
                        <Text style={{ fontWeight: "normal" }}>
                          {edu.school}
                        </Text>
                      </Text>
                      <Text style={styles.eduMeta}>
                        {formatRange(edu.start, edu.end)}
                      </Text>
                    </View>
                    {edu.field ? (
                      <Text style={styles.jobDesc}>{edu.field}</Text>
                    ) : null}
                  </View>
                ))
              ) : (
                <Text style={styles.smallMuted}>No education provided.</Text>
              )}
            </View>
          </View>

          {/* Right column: Summary, Skills */}
          <View style={styles.rightCol}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Skills</Text>
              <View style={styles.skillsList}>
                {resume.skills && resume.skills.length > 0 ? (
                  resume.skills.map((s) => (
                    <Text key={s.id} style={styles.skillPill}>
                      {s.name}
                    </Text>
                  ))
                ) : (
                  <Text style={styles.smallMuted}>No skills listed.</Text>
                )}
              </View>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
};
