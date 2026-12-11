# C1

## C1.a (Basic)

You can explain why the number comes before the design.

Not yet
I understand
I can redo
I have done it
The Repository reading does not look for this point: your Evidence Plan says where it shows.

## C1.b (Solid)

You can say where the number comes from: an assumption plus a fact in the code, with its file and line.

Not yet
I understand
I can redo
I have done it
The Repository reading does not look for this point: your Evidence Plan says where it shows.

## C1.c (Solid)

You can name the seam that holds the number, and say whether it earns its place by leverage or by locality.

Not yet
I understand
I can redo
I have done it
The Repository reading does not look for this point: your Evidence Plan says where it shows.

## C1.d (Solid)

You can show how a test proves the number through the module's interface.

Not yet
I understand
I can redo
I have done it
The Repository reading does not look for this point: your Evidence Plan says where it shows.

## C1.e (Outstanding)

You can say where the design stops holding, what the user sees when it fails, and what was deliberately left out.

Not yet
I understand
I can redo
I have done it
The Repository reading does not look for this point: your Evidence Plan says where it shows.

# C2

## C2.a (Basic)

You can explain which two rules the Architecture Check verifies, and what it prints when a package breaks one.

Not yet
I understand
I can redo
I have done it
Nothing found yet.
To get there: Reread step 1 of C2. Then, on a branch of your fork, import a private name of another package, run uv run tach check, and read the line it prints.

## C2.b (Solid)

You can explain why you can count on a job only once it has gone red on a real mistake.

Not yet
I understand
I can redo
I have done it
The proof:
A pull request on my Evidence Project whose required job went red on a real mistake, then green.

The link to it, on GitHub or GitLab
.../.../file.yml
Found: The Architecture Check runs from .github/workflows/architecture.yml on course-2026-fallback-clean-bench. see it
Found: course-2026-fallback-clean-bench contains the Clean Bench Fallback Branch (it is built on course-2026-fallback-clean-bench). (received from the course: the Clean Bench Fallback Branch)

## C2.c (Solid)

You can explain how the ruleset stops a red pull request from merging.

Not yet
I understand
I can redo
I have done it
Nothing found yet.
To get there: Reread step 3 of C2. Then open Settings, Rules, Rulesets on your fork. If a ruleset requires a job, note which job and which branch. If none does, say what a red pull request can do.

## C2.d (Solid)

You can explain why only what passed is deployed: needs, and the image built once for its commit.

Not yet
I understand
I can redo
I have done it
The proof:
My Evidence Project's workflow, where the deploy needs the jobs and deploys one image built for its commit.

The link to it, on GitHub or GitLab
https://github.com/MaximeMorotti/.../actions/runs/...
Found: The last run, “.github/workflows/architecture.yml” on lab2-private-import-violation, ended failure on 2026-10-02. see it
Found: The last run on course-2026-fallback-clean-bench, “.github/workflows/architecture.yml”, ended success on 2026-10-02. see it

## C2.e (Solid)

You can explain what the Promotion does, and what happens when staging's last deploy failed.

Not yet
I understand
I can redo
I have done it
Nothing found yet.
To get there: Read your Group's Worked Example promotion log: which run it skipped, and which it took.

## C2.f (Solid)

You can say what the pipeline would not catch, and which test would.

Not yet
I understand
I can redo
I have done it
Not visible from your Evidence Project: show it at the Eval

## C2.g (Outstanding)

You can judge the pipeline itself: what one push would cost on a private repository and how to reduce it, or how to take a service through a breaking upgrade (a new version that can stop it from working).

Not yet
I understand
I can redo
I have done it
Not visible from your Evidence Project: show it at the Eval

# C3

## C3.a (Basic)

You can explain why an error is read in production signals, not guessed from the code.

Not yet
I understand
I can redo
I have done it
Not visible from your Evidence Project: show your PostHog at the Eval

## C3.b (Solid)

You can explain how an error reaches PostHog with the user it reached: an identity per request, and a process's own name.

Not yet
I understand
I can redo
I have done it
Nothing found yet.
To get there: Read steps 2 and 4 again. Find where the request's context sets the user's email (step 2), and the name the background process sends with (step 4).

## C3.c (Solid)

You can explain why errors are ranked by the users they reached, then by their rate (errors divided by requests), not by their occurrences.

Not yet
I understand
I can redo
I have done it
Not visible from your Evidence Project: show your PostHog at the Eval

## C3.d (Solid)

You can say which error to leave for later, and the data that says so.

Not yet
I understand
I can redo
I have done it
Not visible from your Evidence Project: show your PostHog at the Eval

## C3.e (Solid)

You can explain how a fix is proved: through the pipeline, then by production's data after the deploy.

Not yet
I understand
I can redo
I have done it
Nothing found yet.
To get there: Read step 5 again: the fix's way through the pipeline, then the error's data after the Promotion.

## C3.f (Outstanding)

You can name a signal that was missing or that misled, such as a thread's errors that count one person as many "users", and the change in the code that would have prevented it.

Not yet
I understand
I can redo
I have done it
Not visible from your Evidence Project: show your PostHog at the Eval

link to the evaluation platforme based over mathutrice:https://cws-workspace-production.azurewebsites.net/
