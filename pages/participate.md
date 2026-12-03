---
title: "Participation"
layout: default
---

# Participation

<p class="lede">CALM is a single mentorship program open to members of the computer architecture
community in academia and industry. Each mentor and mentee pair decides what to discuss and how
often to meet. You can sign up as a mentor, as a mentee, or as both: for example, a senior PhD
student can mentor undergraduates while being mentored by a more senior researcher.</p>

{% assign prog = site.data.program -%}
{% assign cyc = prog.cycles | where: "id", prog.current_cycle | first -%}
<h2 id="key-dates">{{ cyc.label }} sign-ups and key dates</h2>

{% include registration-status.html role="both" %}
{% include cycle-dates.html %}

<p class="page-jump">On this page: <a href="#for-mentors">For mentors</a> · <a href="#for-mentees">For mentees</a> · <a href="#questions">Questions</a></p>

## For mentors

### Who can be a mentor

Faculty members, industry researchers and engineers, postdocs, and senior PhD students
(for example, in their fourth year or later), who mentor undergraduate students. When matching, the committee takes into account
each mentor's position, expertise and the topics they would like to discuss.

### Who you might mentor

Mentees come from different backgrounds, including undergraduate, master's and PhD students and
industry engineers. You can say on the sign-up form which mentees you would like to work with.

### Your role

- Answer your mentee's questions, both about research and about professional and personal
  development.
- Your mentee is encouraged to reach out, schedule meetings and lead the discussion.
- CALM is a mentoring relationship, not a research internship: mentees are not expected to work
  on your projects.
- If you and your mentee might review each other's work, agree together whether to declare a
  conflict of interest, and follow the guidelines of the conference, journal or funding body.

### Time commitment

On the sign-up form you choose how often you would like to meet, such as once a month, once
every two months, or once a quarter. Meetings usually last half an hour to an hour.

### If something changes

If your mentee stops responding, or you can no longer support your mentees, let your mentee
know and email us so we can keep track of who is still matched.

### Sign up as a mentor

{% include registration-status.html role="mentor" %}

## For mentees

### Who can be a mentee

Undergraduate, master's and PhD students interested in, or already working in, computer
architecture research, and industry researchers and engineers working in related areas.
Having an advisor is not a problem: CALM complements your advisor's guidance, and we encourage
you to let your advisor know you are taking part.

### How matching works

After sign-ups close, the CALM committee matches mentees with mentors according to the
preferences given on the sign-up forms. We cannot guarantee a match for every mentee. If you
are not matched right away, you stay on a waitlist, and we check it as new mentors sign up.
If a match turns out not to be a good fit, contact us and we will try to find another mentor.

### What we ask of mentees

- Lead the communication: reach out to your mentor and propose a meeting time that works for
  both of you.
- Prepare for each meeting, for example with a few slides or a list of questions.
- Agree with your mentor on what you will discuss and what each of you expects. Mentors offer
  advice and perspective; they are not expected to supervise your research.
- If your mentor does not respond after several emails, or you want to end the mentorship
  early (for example, because you found a job), let your mentor know and email us.

### What you can get from CALM

- Feedback on your current project and help brainstorming new ideas.
- Insight from mentors in related areas and in industry.
- Guidance on graduate school applications, job searches, and academic and industry careers.
- A professional relationship that continues across conferences.

### Sign up as a mentee

{% include registration-status.html role="mentee" %}

## Questions

More answers are in the [FAQs]({{ '/pages/faqs.html' | relative_url }}). For anything else,
email us at [{{ site.email }}](mailto:{{ site.email }}).
