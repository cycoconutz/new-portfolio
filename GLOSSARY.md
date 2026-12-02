# Portfolio

The public site at johndyates.com. It exists to get a **Reviewer** to read the **Resume**, review the **Work**, and email the owner.

## Language

**Reviewer**:
A recruiter or hiring manager reading the site to decide whether to contact the owner.
_Avoid_: Visitor, user, client

**Work**:
A featured piece the owner built, shown to a **Reviewer** with a description, proof points and a live link. One **Work** has one entry in the **Catalog**.
_Avoid_: Project, case study, app

**Catalog**:
The full set of **Work**, one page each, kept in the Catalog source in this repo and shown on the **Portfolio** at `/work`, reached by a flashy transition.
_Avoid_: Gallery, project list

**Featured work**:
The few **Work** entries (today Lulla, Deadwax, IronLog) shown in the home page strip, which links on to the **Catalog**. The **Catalog** is the source of truth; the strip is derived from it.
_Avoid_: Selected projects

**Resume**:
The one-page PDF of the owner's experience, served at `/resume.pdf` and versioned by `RESUME_VERSION`.
_Avoid_: CV

**Conversion**:
A **Reviewer** downloading the **Resume**, reviewing **Work**, and then emailing the owner, in that order.
_Avoid_: Lead, hit
