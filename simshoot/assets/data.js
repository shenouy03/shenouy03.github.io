window.SIMSHOOT_GALLERY = {
  "b1_adapters": [
    {
      "adapter_id": "cam_orbit",
      "adapter_label": "Camera Orbit",
      "cases": [
        {
          "case_id": "02973",
          "track_label": "Targeted",
          "round_label": "Round 1",
          "headline": "Raising camera elevation to rebalance perspective",
          "summary": "Raising the viewpoint from road level to chest height requires 3D perspective synthesis; our cam_orbit LoRA elevates cleanly while pretrained H3 produces virtually no viewpoint change.",
          "failure_tag": "Native H3 Failure: No Viewpoint Shift",
          "action_id": "camera.orbit_elevation(direction=higher)",
          "input_img": "assets/media/img/2af0dfe74b6be1e6ca09-w760.webp",
          "input_note": "Starting frame F0 for Round 1. Identical prompt and noise schedule are passed to both simulators.",
          "lora_video": "assets/media/vid/24ebc0e4f32c06a175ca.mp4",
          "vanilla_video": "assets/media/vid/04a343188ab9553e7110.mp4",
          "lora_badge": "Accepted (F19)",
          "vanilla_badge": "Rejected (F0)",
          "lora_note": "Visibly raises camera elevation to reduce foreground boot dominance while keeping the subject's arms, smile, and hillside consistent.",
          "vanilla_note": "Fails to raise the camera viewpoint across all 39 frames."
        }
      ]
    },
    {
      "adapter_id": "cam_translate",
      "adapter_label": "Camera Translate",
      "cases": [
        {
          "case_id": "00800",
          "track_label": "Open-ended",
          "round_label": "Round 1",
          "headline": "Reframing the subject horizontally toward image-left along the boardwalk",
          "summary": "Our cam_translate LoRA executes a smooth horizontal reframe (camera.reframe_x) toward image-left, opening clean water margin past her raised elbow while keeping her face, parted lips, and hands steady (accepted at F12); pretrained H3 shifts less and introduces off-target mouth and hand drift (rejected, F0 kept).",
          "failure_tag": "Native H3 Failure: Weak Shift & Pose/Expression Drift",
          "action_id": "camera.reframe_x(direction=image_left)",
          "input_img": "assets/media/img/145aea2f5b245cc6fa4f-w760.webp",
          "input_note": "Starting frame F0 for Round 1. Identical prompt and noise schedule are passed to both simulators.",
          "lora_video": "assets/media/vid/df0570554d8f67806d29.mp4",
          "vanilla_video": "assets/media/vid/f94bafd36a9c4b156303.mp4",
          "lora_badge": "Accepted (F12)",
          "vanilla_badge": "Rejected (F0)",
          "lora_note": "Cleanly reframes the subject toward image-left to give the raised elbow breathing room while keeping her face, expression, peace sign, and phone hand intact (F12).",
          "vanilla_note": "Produces weaker leftward shift while altering her lips/expression and lowering the phone-holding hand—rejected by the Selector (F0)."
        }
      ]
    },
    {
      "adapter_id": "cam_zoom",
      "adapter_label": "Camera Zoom",
      "cases": [
        {
          "case_id": "05418",
          "track_label": "Open-ended",
          "round_label": "Round 1",
          "headline": "Smooth optical zoom-in for an intimate upper-body portrait",
          "summary": "Our cam_zoom LoRA produces a calibrated optical push-in with clean intermediate framing options, keeping the white shoulder flower and braid intact; pretrained H3 zooms slowly and inconsistently.",
          "failure_tag": "Native H3 Failure: Weak / Sluggish Extent",
          "action_id": "camera.zoom(direction=in)",
          "input_img": "assets/media/img/18264022d8addf7ee1bb-w760.webp",
          "input_note": "Starting frame F0 for Round 1. Identical prompt and noise schedule are passed to both simulators.",
          "lora_video": "assets/media/vid/e26ec985548dc61d08a5.mp4",
          "vanilla_video": "assets/media/vid/aab8daf2cb5d4436865f.mp4",
          "lora_badge": "Accepted (F15)",
          "vanilla_badge": "Accepted (F38)",
          "lora_note": "Smooth, centered focal-length push-in providing crisp intermediate framing while keeping the shoulder flower intact.",
          "vanilla_note": "Weak zoom progression with sluggish framing response across the 39 frames."
        }
      ]
    },
    {
      "adapter_id": "cam_dof",
      "adapter_label": "Depth of Field",
      "cases": [
        {
          "case_id": "05367",
          "track_label": "Open-ended",
          "round_label": "Round 3",
          "headline": "Progressively opening aperture for optical background bokeh (Round 3)",
          "summary": "Both branches execute camera.aperture(direction=wider) in Round 3. Our cam_dof LoRA smoothly softens the bright woodland foliage and distant trunks while keeping her face, hat, and brooch sharp (accepted at F38); pretrained H3 leaves the background largely unchanged and is rejected twice in a row (rejected in R3 and R4, F0 kept).",
          "failure_tag": "Native H3 Failure: Optical Defocus Ignored",
          "action_id": "camera.aperture(direction=wider)",
          "input_img": "assets/media/img/3e84466bf9da6882a346-w760.webp",
          "input_note": "Both branches execute the same camera.aperture(direction=wider) primitive at Round 3.",
          "lora_video": "assets/media/vid/712acd9474c249b1ca33.mp4",
          "vanilla_video": "assets/media/vid/1b00eba02aa9525cc8cc.mp4",
          "lora_badge": "Accepted (F38)",
          "vanilla_badge": "Rejected (F0)",
          "lora_note": "Cleanly increases optical background bokeh across the rollout while keeping facial features, hat, and brooch sharp (accepted F38).",
          "vanilla_note": "Leaves woodland foliage nearly unchanged across all 39 frames—rejected for insufficient effect in both Round 3 and its Round 4 retry (F0)."
        }
      ]
    },
    {
      "adapter_id": "pose",
      "adapter_label": "Pose",
      "cases": [
        {
          "case_id": "03321",
          "track_label": "Open-ended",
          "round_label": "Round 1",
          "headline": "Resting the right hand naturally into the trouser pocket",
          "summary": "SimShoot's pose LoRA cleanly moves the right hand into the visible pocket with natural wrist articulation while locking the stance, sunglasses, and wall; pretrained H3 ignores the request and stays static.",
          "failure_tag": "Native H3 Failure: Action Ignored",
          "action_id": "pose.open(\"The person rests their own right hand inside the visible right trouser pocket with the thumb outside, keeping the right elbow close to its current position and the other arm unchanged.\")",
          "input_img": "assets/media/img/c9a6bc83cc58da72fb23-w760.webp",
          "input_note": "Starting frame F0 for Round 1. Identical prompt and noise schedule are passed to both simulators.",
          "lora_video": "assets/media/vid/f9f3b59000f794bfa7f4.mp4",
          "vanilla_video": "assets/media/vid/75c4cc51205fc71fab8e.mp4",
          "lora_badge": "Accepted (F29)",
          "vanilla_badge": "Rejected (F0)",
          "lora_note": "Smoothly guides the right hand into the pocket while preserving facial sharpness, scarf, jacket, and background masonry.",
          "vanilla_note": "No visible hand displacement across all 39 frames."
        }
      ]
    },
    {
      "adapter_id": "expression",
      "adapter_label": "Expression",
      "cases": [
        {
          "case_id": "03975",
          "track_label": "Targeted",
          "round_label": "Round 1",
          "headline": "Redirecting eye gaze toward the yellow flowers without turning the head",
          "summary": "The action explicitly isolates eye gaze while locking head pose. Our expression LoRA redirects both eyes cleanly; pretrained H3 entangles gaze with unwanted head rotation.",
          "failure_tag": "Native H3 Failure: Off-Target Head Turn",
          "action_id": "expression.gaze_target(gaze_target=image_right)",
          "input_img": "assets/media/img/6fef5249076dbb37a659-w760.webp",
          "input_note": "Starting frame F0 for Round 1. Identical prompt and noise schedule are passed to both simulators.",
          "lora_video": "assets/media/vid/f42257d9d175916535d1.mp4",
          "vanilla_video": "assets/media/vid/42cc68241762506e078b.mp4",
          "lora_badge": "Accepted (F19)",
          "vanilla_badge": "Accepted (F22)",
          "lora_note": "Shifts eye gaze smoothly toward image-right while holding head angle, nose alignment, lips, and garden framing steady.",
          "vanilla_note": "Rotates the head and nose along with the eyes, violating the fixed-head preservation constraint."
        }
      ]
    },
    {
      "adapter_id": "light",
      "adapter_label": "Lighting",
      "cases": [
        {
          "case_id": "05456",
          "track_label": "Open-ended",
          "round_label": "Round 1",
          "headline": "Coherently warming color temperature across complexion and bar ambience",
          "summary": "In Round 1, both branches run light.color_temperature(direction=warmer). Our lighting LoRA warms both her cool-cast complexion and the ambient bar illumination smoothly and coherently (accepted at F19) while locking pose and cocktail glass; pretrained H3 warms the background slower (leaving the window frame cooler) and introduces slight downward glass and head drift.",
          "failure_tag": "Native H3 Failure: Slower Ambient Warming & Slight Pose Drift",
          "action_id": "light.color_temperature(direction=warmer)",
          "input_img": "assets/media/img/f09dc6c312ada96f3cbc-w760.webp",
          "input_note": "Starting frame F0 for Round 1. Identical prompt and noise schedule are passed to both simulators.",
          "lora_video": "assets/media/vid/eb1a3a379e179069cc57.mp4",
          "vanilla_video": "assets/media/vid/62f00eb0abf6d94db6ce.mp4",
          "lora_badge": "Accepted (F19)",
          "vanilla_badge": "Accepted (F29)",
          "lora_note": "Smoothly warms both complexion and surrounding bar illumination by F19 while keeping pose, gaze, expression, and cocktail glass completely steady.",
          "vanilla_note": "Warms skin more slowly (needing F29) while leaving the window frame cooler and introducing slight downward cocktail-glass and late head drift."
        }
      ]
    }
  ],
  "b2_cases": [
    {
      "case_id": "01839",
      "track_label": "Targeted",
      "round_label": "R02",
      "adapter_label": "Camera Zoom",
      "short_label": "Zoom Out · Shoulder Margin",
      "headline": "Pinpointing exact zoom-out margin without excessive widening",
      "summary": "Terminal frame F38 over-widens the garden scene and shrinks facial presence. SimShoot inspects the coarse 5-frame sheet, opens the F10–F19 interval, and selects F12—giving the right shoulder comfortable breathing room while preserving portrait intimacy.",
      "action_id": "camera.zoom(direction=out)",
      "selected_label": "F12",
      "refine_bracket": "F10–F19",
      "input_img": "assets/media/img/59d3a357f27cc75e844e-w880.webp",
      "f38_img": "assets/media/img/d8fdc4ec0dc6ec1770ee-w880.webp",
      "selected_img": "assets/media/img/bc3be79313626a13f3a2-w880.webp",
      "f38_note": "Raw terminal F38 (without Selector) zooms out much further than needed, shrinking the subject's face and altering visual balance. (In the benchmark's {F0, F38} binary Selector replay, this overshoot causes the Selector to reject F38 and revert to F0.)",
      "ours_note": "Refining F10–F19 pinpoints F12: clean breathing room around the shoulder and left eaves while preserving facial sharpness and natural hands.",
      "coarse_frames": [
        {
          "label": "F0",
          "src": "assets/media/img/59d3a357f27cc75e844e-w460.webp",
          "in_bracket": false
        },
        {
          "label": "F10",
          "src": "assets/media/img/fed1373207b57c6569ac-w460.webp",
          "in_bracket": true
        },
        {
          "label": "F19",
          "src": "assets/media/img/d5a3086982bb8ebf284a-w460.webp",
          "in_bracket": true
        },
        {
          "label": "F29",
          "src": "assets/media/img/5b23c0e4819f56a2bf75-w460.webp",
          "in_bracket": false
        },
        {
          "label": "F38",
          "src": "assets/media/img/d8fdc4ec0dc6ec1770ee-w460.webp",
          "in_bracket": false
        }
      ],
      "refine_frames": [
        {
          "label": "F10",
          "src": "assets/media/img/fed1373207b57c6569ac-w460.webp"
        },
        {
          "label": "F12",
          "src": "assets/media/img/bc3be79313626a13f3a2-w460.webp"
        },
        {
          "label": "F15",
          "src": "assets/media/img/3b2dedf3fa584df9e2f8-w460.webp"
        },
        {
          "label": "F17",
          "src": "assets/media/img/0beb2190cccae61622ad-w460.webp"
        },
        {
          "label": "F19",
          "src": "assets/media/img/d5a3086982bb8ebf284a-w460.webp"
        }
      ]
    },
    {
      "case_id": "05139",
      "track_label": "Open-ended",
      "round_label": "R02",
      "adapter_label": "Lighting",
      "short_label": "Night Fill · Balanced Facial Light",
      "headline": "Lifting facial shadow contrast without washing out night atmosphere",
      "summary": "Terminal frame F38 pushes facial brightening too far into a pale, flattened look. SimShoot evaluates the coarse candidates and interior interval to choose F29, balancing readable facial shadows with authentic nighttime depth.",
      "action_id": "light.key_flatten()",
      "selected_label": "F29",
      "refine_bracket": "F10–F19",
      "input_img": "assets/media/img/34ac6d7eda5be6ef8a9e-w880.webp",
      "f38_img": "assets/media/img/e3142d6584ae85177836-w880.webp",
      "selected_img": "assets/media/img/be2246d1558b558a621e-w880.webp",
      "f38_note": "Raw terminal F38 (without Selector) over-brightens the face into a paler, flattened tone that breaks the natural evening contrast.",
      "ours_note": "SimShoot selects F29: both eyes and smile read clearly with intrusive cheek shadow lifted, while retaining natural evening modeling.",
      "coarse_frames": [
        {
          "label": "F0",
          "src": "assets/media/img/34ac6d7eda5be6ef8a9e-w460.webp",
          "in_bracket": false
        },
        {
          "label": "F10",
          "src": "assets/media/img/3e33baf063f6ccb46b43-w460.webp",
          "in_bracket": true
        },
        {
          "label": "F19",
          "src": "assets/media/img/d018a04906ac61b13fba-w460.webp",
          "in_bracket": true
        },
        {
          "label": "F29",
          "src": "assets/media/img/be2246d1558b558a621e-w460.webp",
          "in_bracket": false
        },
        {
          "label": "F38",
          "src": "assets/media/img/e3142d6584ae85177836-w460.webp",
          "in_bracket": false
        }
      ],
      "refine_frames": [
        {
          "label": "F10",
          "src": "assets/media/img/3e33baf063f6ccb46b43-w460.webp"
        },
        {
          "label": "F12",
          "src": "assets/media/img/d44e9b6289805310d871-w460.webp"
        },
        {
          "label": "F15",
          "src": "assets/media/img/d84c9e6bae81f39755e3-w460.webp"
        },
        {
          "label": "F17",
          "src": "assets/media/img/757cde8a7ffb2ffe9bd3-w460.webp"
        },
        {
          "label": "F19",
          "src": "assets/media/img/d018a04906ac61b13fba-w460.webp"
        }
      ]
    },
    {
      "case_id": "01080",
      "track_label": "Targeted",
      "round_label": "R03",
      "adapter_label": "Camera Orbit",
      "short_label": "Camera Orbit · Clear Wall Fixture",
      "headline": "Orbiting just enough to move the wall security camera off the crown",
      "summary": "Terminal frame F38 swings the camera too far around, distorting perspective and subject angle. SimShoot brackets F10–F19 and refines to F17—cleanly separating the white wall camera from behind the head with minimal viewpoint distortion.",
      "action_id": "camera.orbit_azimuth(direction=clockwise_from_above)",
      "selected_label": "F17",
      "refine_bracket": "F10–F19",
      "input_img": "assets/media/img/89fe09a7e2def7e3845a-w880.webp",
      "f38_img": "assets/media/img/517a7a818a5c2beb7cd1-w880.webp",
      "selected_img": "assets/media/img/1a93ab48be1f6852e971-w880.webp",
      "f38_note": "Raw terminal F38 (without Selector) over-orbits the scene, introducing an excessive viewpoint swing well beyond what is needed to clear the fixture.",
      "ours_note": "Opening F10–F19 pinpoints F17: the wall-mounted camera moves cleanly left of the head while keeping gaze, hand-to-cheek contact, and subject scale intact.",
      "coarse_frames": [
        {
          "label": "F0",
          "src": "assets/media/img/89fe09a7e2def7e3845a-w460.webp",
          "in_bracket": false
        },
        {
          "label": "F10",
          "src": "assets/media/img/8df8ec57100b5251cf9f-w460.webp",
          "in_bracket": true
        },
        {
          "label": "F19",
          "src": "assets/media/img/4495222cccca71bee30b-w460.webp",
          "in_bracket": true
        },
        {
          "label": "F29",
          "src": "assets/media/img/4bfdfe594906a0d4e819-w460.webp",
          "in_bracket": false
        },
        {
          "label": "F38",
          "src": "assets/media/img/517a7a818a5c2beb7cd1-w460.webp",
          "in_bracket": false
        }
      ],
      "refine_frames": [
        {
          "label": "F10",
          "src": "assets/media/img/8df8ec57100b5251cf9f-w460.webp"
        },
        {
          "label": "F12",
          "src": "assets/media/img/fbe2c381f2d35c1a2120-w460.webp"
        },
        {
          "label": "F15",
          "src": "assets/media/img/416bc595d27db805b35f-w460.webp"
        },
        {
          "label": "F17",
          "src": "assets/media/img/1a93ab48be1f6852e971-w460.webp"
        },
        {
          "label": "F19",
          "src": "assets/media/img/4495222cccca71bee30b-w460.webp"
        }
      ]
    },
    {
      "case_id": "05236",
      "track_label": "Targeted",
      "round_label": "R01",
      "adapter_label": "Expression",
      "short_label": "Expression · Subtle Lip Parting",
      "headline": "Controlling micro-expression extent for a natural narrow lip opening",
      "summary": "Terminal frame F38 overshoots into a wider mouth opening than requested. SimShoot narrows down to F10–F19 and selects F17, delivering an exact subtle lip separation while keeping gaze, sparklers, and facial identity steady.",
      "action_id": "expression.open(\"The person parts the lips slightly into a narrow natural opening, keeping the mouth corners, jaw position, cheeks, eyes, and gaze unchanged.\")",
      "selected_label": "F17",
      "refine_bracket": "F10–F19",
      "input_img": "assets/media/img/9372243573b76f08ac0c-w880.webp",
      "f38_img": "assets/media/img/5a37c6df71c08d87fb6c-w880.webp",
      "selected_img": "assets/media/img/5e834011908388453bf1-w880.webp",
      "f38_note": "Raw terminal F38 (without Selector) overshoots into a noticeably wider mouth opening, breaking the subtle, quiet expression requested by the prompt.",
      "ours_note": "Refining F10–F19 pinpoints F17: a restrained, natural narrow lip parting with zero jaw shift, exposed teeth, or gaze drift.",
      "coarse_frames": [
        {
          "label": "F0",
          "src": "assets/media/img/9372243573b76f08ac0c-w460.webp",
          "in_bracket": false
        },
        {
          "label": "F10",
          "src": "assets/media/img/7bf053a3b80d479d4429-w460.webp",
          "in_bracket": true
        },
        {
          "label": "F19",
          "src": "assets/media/img/e1386d9bbb296b865455-w460.webp",
          "in_bracket": true
        },
        {
          "label": "F29",
          "src": "assets/media/img/fbdcf1d5b2d356c2fa24-w460.webp",
          "in_bracket": false
        },
        {
          "label": "F38",
          "src": "assets/media/img/5a37c6df71c08d87fb6c-w460.webp",
          "in_bracket": false
        }
      ],
      "refine_frames": [
        {
          "label": "F10",
          "src": "assets/media/img/7bf053a3b80d479d4429-w460.webp"
        },
        {
          "label": "F12",
          "src": "assets/media/img/3d84ee30be1c54ddd871-w460.webp"
        },
        {
          "label": "F15",
          "src": "assets/media/img/b17c0157cf78577f5fcb-w460.webp"
        },
        {
          "label": "F17",
          "src": "assets/media/img/5e834011908388453bf1-w460.webp"
        },
        {
          "label": "F19",
          "src": "assets/media/img/e1386d9bbb296b865455-w460.webp"
        }
      ]
    }
  ],
  "b3_cases": [
    {
      "case_id": "05189",
      "track_label": "Open-ended",
      "benefit_group": "adapt",
      "benefit_label": "Benefit I · Dynamic Plan Adaptation",
      "short_label": "05189 · Emergent DoF Polish",
      "headline": "Adding an emergent aperture action after inspecting Round 1",
      "summary": "After the shared Round-1 zoom brings the subject and yellow leaves closer, the pre-committed fixed list stops immediately. Observing the tighter crop, SimShoot's adaptive Planner recognizes the busy autumn ground directly behind the hands and dynamically adds camera.aperture(wider) to create clean subject-background separation.",
      "case_note": "Observe how Fixed stops right after the shared Round-1 zoom, while SimShoot inspects the tighter crop and adds camera.aperture(wider) in Round 2 to soften the busy autumn ground.",
      "initial_plan": [
        {
          "index": 1,
          "family": "camera",
          "label": "zoom",
          "action": "camera.zoom(direction=in)"
        }
      ],
      "fixed_tag": "Static 1-step queue · stops after zoom",
      "ours_tag": "Appends emergent aperture step after inspecting S1",
      "input_img": "assets/media/img/eeae99c81ae689649f52-w760.webp",
      "feedback_final": "assets/media/img/01bcae9637d883c505c9-w760.webp",
      "fixed_final": "assets/media/img/e8f4ace42909e32dcf43-w760.webp",
      "feedback_summary": "2 accepted edits (zoom → emergent aperture)",
      "fixed_summary": "1 accepted edit (stopped after zoom)",
      "feedback_stats": "2/2 accepted",
      "fixed_stats": "1/1 accepted",
      "feedback_steps": [
        {
          "round_label": "Round 1",
          "accepted": true,
          "is_stop": false,
          "badge": "Accepted · F5",
          "action_short": "camera.zoom(direction=in)",
          "note": "F5 provides a small but visible improvement in facial presence while keeping the leaf-holding story readable. Its face close-up retains sharp …",
          "img": "assets/media/img/e8f4ace42909e32dcf43-w540.webp",
          "video": "assets/media/vid/32dd9432ffb56d5fbda2.mp4",
          "planner_reason": "A tighter crop directly addresses the excess space above her and should make her face more prominent. The selector can keep a frame that strengthens the portrait while preserving the hands and leaves.",
          "action_full": "camera.zoom(direction=in)",
          "plan_queue": [
            {
              "status": "pending",
              "label": "zoom"
            }
          ],
          "change_label": "Shared Step 1",
          "change_kind": "neutral",
          "change_desc": "Same starting zoom as Fixed."
        },
        {
          "round_label": "Round 2",
          "accepted": true,
          "is_stop": false,
          "badge": "Accepted · F29",
          "action_short": "camera.aperture(direction=wider)",
          "note": "F29 gives the face and cupped leaves clear visual priority without sacrificing the setting's texture. The face close-up preserves her identity…",
          "img": "assets/media/img/01bcae9637d883c505c9-w540.webp",
          "video": "assets/media/vid/6f62b68d184159e73c87.mp4",
          "planner_reason": "The framing correction is complete, and the pose, expression, viewpoint, and lighting already serve the portrait. Background detail is the remaining concrete distraction, so a moderate aperture adjustment is the appropriate final edit.",
          "action_full": "camera.aperture(direction=wider)",
          "plan_queue": [
            {
              "status": "done",
              "label": "zoom"
            },
            {
              "status": "pending",
              "label": "aperture"
            }
          ],
          "change_label": "+ Added Emergent Step",
          "change_kind": "added",
          "change_desc": "Inspecting tighter crop S1, Planner spots busy autumn ground behind the hands and dynamically adds camera.aperture(wider)."
        }
      ],
      "fixed_steps": [
        {
          "round_label": "Round 1",
          "accepted": true,
          "is_stop": false,
          "badge": "Accepted · F5",
          "action_short": "camera.zoom(direction=in)",
          "note": "F5 provides a small but visible improvement in facial presence while keeping the leaf-holding story readable. Its face close-up retains sharp …",
          "img": "assets/media/img/e8f4ace42909e32dcf43-w540.webp",
          "video": "assets/media/vid/32dd9432ffb56d5fbda2.mp4",
          "planner_reason": "A tighter crop directly addresses the excess space above her and should make her face more prominent. The selector can keep a frame that strengthens the portrait while preserving the hands and leaves.",
          "action_full": "camera.zoom(direction=in)",
          "plan_queue": [
            {
              "status": "pending",
              "label": "zoom"
            }
          ],
          "change_label": "Pre-committed Step 1",
          "change_kind": "neutral",
          "change_desc": "Executes initial planned zoom."
        },
        {
          "round_label": "Round 2",
          "accepted": false,
          "is_stop": true,
          "badge": "Stop",
          "action_short": "Fixed list exhausted",
          "note": "Open-loop execution terminates after exhausting the precommitted action list.",
          "img": null,
          "video": null,
          "planner_reason": "The precommitted list is exhausted.",
          "action_full": "Fixed list exhausted",
          "plan_queue": [
            {
              "status": "done",
              "label": "zoom"
            }
          ],
          "change_label": "Queue Exhausted → Stop",
          "change_kind": "muted",
          "change_desc": "Pre-committed list has no further steps; stops immediately."
        }
      ]
    },
    {
      "case_id": "05570",
      "track_label": "Open-ended",
      "benefit_group": "adapt",
      "benefit_label": "Benefit I · Dynamic Plan Adaptation",
      "short_label": "05570 · Revised Action Sequence",
      "headline": "Revising the planned action sequence after observing the Round-1 smile",
      "summary": "The pre-committed fixed plan follows the Round-1 smile with fill lighting alone. After seeing the warm smile in S1, SimShoot's adaptive Planner re-evaluates the spatial balance between the portrait and the architectural mural behind her, switching to camera.zoom(in) followed by camera.aperture(wider) for a markedly stronger composition.",
      "case_note": "Observe how Fixed only follows the smile with fill lighting, whereas SimShoot inserts camera.zoom(in) after Round 1 and later drops stalled fill lighting to pivot to camera.aperture(wider).",
      "initial_plan": [
        {
          "index": 1,
          "family": "expression",
          "label": "smile",
          "action": "expression.closed_lip_smile()"
        },
        {
          "index": 2,
          "family": "light",
          "label": "fill light",
          "action": "light.fill(direction=stronger)"
        }
      ],
      "fixed_tag": "Static 2-step queue · smile → fill light",
      "ours_tag": "Inserts zoom after S1; drops stalled light & pivots to aperture",
      "input_img": "assets/media/img/161f020ab17edd7e5802-w760.webp",
      "feedback_final": "assets/media/img/4d0871e5d742df1c0797-w760.webp",
      "fixed_final": "assets/media/img/b477dae997b3fef7593e-w760.webp",
      "feedback_summary": "3 accepted edits (smile → zoom → aperture)",
      "fixed_summary": "2 accepted edits (smile → fill light)",
      "feedback_stats": "3/5 accepted",
      "fixed_stats": "2/3 accepted",
      "feedback_steps": [
        {
          "round_label": "Round 1",
          "accepted": true,
          "is_stop": false,
          "badge": "Accepted · F19",
          "action_short": "expression.closed_lip_smile()",
          "note": "F19 provides the best balance of warmth and restraint: the smile is clearly visible without looking forced or overly broad, and her reserved n…",
          "img": "assets/media/img/f8cefd23336274c7218e-w540.webp",
          "video": "assets/media/vid/05ade948437b981e0a7f.mp4",
          "planner_reason": "The reserved expression is the clearest opportunity to make this already well-framed portrait feel more welcoming, and a closed-lip smile is a reliable, restrained adjustment.",
          "action_full": "expression.closed_lip_smile()",
          "plan_queue": [
            {
              "status": "pending",
              "label": "smile"
            },
            {
              "status": "pending",
              "label": "fill light"
            }
          ],
          "change_label": "Shared Step 1",
          "change_kind": "neutral",
          "change_desc": "Same starting smile as Fixed."
        },
        {
          "round_label": "Round 2",
          "accepted": true,
          "is_stop": false,
          "badge": "Accepted · F19",
          "action_short": "camera.zoom(direction=in)",
          "note": "F19 provides the strongest visible composition improvement in the available sheet: the face is more prominent and the overhead space is reduce…",
          "img": "assets/media/img/7eb54fc6464ae4f31fc6-w540.webp",
          "video": "assets/media/vid/387c5c699081141ee1ed.mp4",
          "planner_reason": "The smile is resolved, and a tighter composition offers a clear improvement without changing her natural pose. Making the face larger before the lighting edit also gives the following round more facial detail to preserve.",
          "action_full": "camera.zoom(direction=in)",
          "plan_queue": [
            {
              "status": "done",
              "label": "smile"
            },
            {
              "status": "pending",
              "label": "zoom"
            },
            {
              "status": "pending",
              "label": "fill light"
            }
          ],
          "change_label": "+ Inserted Zoom Before Lighting",
          "change_kind": "added",
          "change_desc": "Seeing S1, Planner judges overhead mural still competes with the face and inserts camera.zoom(in) before lighting."
        },
        {
          "round_label": "Round 3",
          "accepted": false,
          "is_stop": false,
          "badge": "Rejected (insufficient change) → F0",
          "action_short": "light.fill(direction=stronger)",
          "note": "None of the generated frames provides a clear photographic improvement over CURRENT or visibly achieves the requested modest shadow lift. The …",
          "img": "assets/media/img/7eb54fc6464ae4f31fc6-w540.webp",
          "video": "assets/media/vid/ecd6c138580b19de8fa4.mp4",
          "planner_reason": "The expression and composition are now successful. Moderate fill directly addresses the remaining imbalance between the two sides of her face and offers a useful final improvement while preserving the photograph's natural daylight character.",
          "action_full": "light.fill(direction=stronger)",
          "plan_queue": [
            {
              "status": "done",
              "label": "smile"
            },
            {
              "status": "done",
              "label": "zoom"
            },
            {
              "status": "pending",
              "label": "fill light"
            }
          ],
          "change_label": "Resumes Planned Step (Fill Light)",
          "change_kind": "neutral",
          "change_desc": "Attempts fill light on the tighter portrait; rejected."
        },
        {
          "round_label": "Round 4",
          "accepted": false,
          "is_stop": false,
          "badge": "Rejected (insufficient change) → F0",
          "action_short": "light.fill(direction=stronger) (refined retry)",
          "note": "Keep CURRENT because none of the generated frames visibly improves the balance between the two eyes or reveals additional shadow detail. The c…",
          "img": "assets/media/img/7eb54fc6464ae4f31fc6-w540.webp",
          "video": "assets/media/vid/254331c8f0aced1d92ea.mp4",
          "planner_reason": "The prior video held the existing lighting with only minor tonal fluctuation, leaving the face's shadow imbalance unresolved. Retry the fill adjustment because a modest lift would improve facial readability without changing the portrait's mood.",
          "action_full": "light.fill(direction=stronger) (refined retry)",
          "plan_queue": [
            {
              "status": "done",
              "label": "smile"
            },
            {
              "status": "done",
              "label": "zoom"
            },
            {
              "status": "pending",
              "label": "fill light"
            }
          ],
          "change_label": "↻ Retry with Explicit Shadow Note",
          "change_kind": "rewritten",
          "change_desc": "Adds explicit note lifting shaded left eye/cheek while locking right-side highlights; still rejected."
        },
        {
          "round_label": "Round 5",
          "accepted": true,
          "is_stop": false,
          "badge": "Accepted · F38",
          "action_short": "camera.aperture(direction=wider)",
          "note": "F38 offers the strongest visible improvement in background separation without taking the blur too far. Rechecking its face close-up against CU…",
          "img": "assets/media/img/4d0871e5d742df1c0797-w540.webp",
          "video": "assets/media/vid/4d23b2d35ac95b2d8429.mp4",
          "planner_reason": "The accepted expression and framing already work, and the lighting step has exhausted its two attempts. Background detail remains a concrete distraction that an available action can address. Aperture is the appropriate final edit because it can strengthen attention on her face without changing her pose or the scene.",
          "action_full": "camera.aperture(direction=wider)",
          "plan_queue": [
            {
              "status": "done",
              "label": "smile"
            },
            {
              "status": "done",
              "label": "zoom"
            },
            {
              "status": "dropped",
              "label": "fill light"
            },
            {
              "status": "pending",
              "label": "aperture"
            }
          ],
          "change_label": "⇄ Dropped Stalled Light → Added Aperture",
          "change_kind": "pivoted",
          "change_desc": "Drops exhausted lighting step and pivots to camera.aperture(wider) to quiet sharp background lines."
        }
      ],
      "fixed_steps": [
        {
          "round_label": "Round 1",
          "accepted": true,
          "is_stop": false,
          "badge": "Accepted · F19",
          "action_short": "expression.closed_lip_smile()",
          "note": "F19 provides the best balance of warmth and restraint: the smile is clearly visible without looking forced or overly broad, and her reserved n…",
          "img": "assets/media/img/f8cefd23336274c7218e-w540.webp",
          "video": "assets/media/vid/05ade948437b981e0a7f.mp4",
          "planner_reason": "The reserved expression is the clearest opportunity to make this already well-framed portrait feel more welcoming, and a closed-lip smile is a reliable, restrained adjustment.",
          "action_full": "expression.closed_lip_smile()",
          "plan_queue": [
            {
              "status": "pending",
              "label": "smile"
            },
            {
              "status": "pending",
              "label": "fill light"
            }
          ],
          "change_label": "Pre-committed Step 1",
          "change_kind": "neutral",
          "change_desc": "Executes initial planned closed-lip smile."
        },
        {
          "round_label": "Round 2",
          "accepted": false,
          "is_stop": false,
          "badge": "Rejected (insufficient change) → F0",
          "action_short": "light.fill(direction=stronger)",
          "note": "Keep CURRENT because none of the generated frames offers a visible improvement in facial light balance. They preserve the previous round's wel…",
          "img": "assets/media/img/f8cefd23336274c7218e-w540.webp",
          "video": "assets/media/vid/5036440b633c708bd203.mp4",
          "planner_reason": "Execute precommitted step 2, attempt 1.",
          "action_full": "light.fill(direction=stronger)",
          "plan_queue": [
            {
              "status": "done",
              "label": "smile"
            },
            {
              "status": "pending",
              "label": "fill light"
            }
          ],
          "change_label": "Pre-committed Step 2 (Attempt 1)",
          "change_kind": "neutral",
          "change_desc": "Executes fixed fill light; rejected (no visible lift)."
        },
        {
          "round_label": "Round 3",
          "accepted": true,
          "is_stop": false,
          "badge": "Accepted · F29",
          "action_short": "light.fill(direction=stronger)",
          "note": "F29 provides the best moderate fill: the shadow side has useful detail and the facial contrast is softened, yet the image-right highlight, fac…",
          "img": "assets/media/img/b477dae997b3fef7593e-w540.webp",
          "video": "assets/media/vid/982feca60a91f4cc8da7.mp4",
          "planner_reason": "Execute precommitted step 2, attempt 2.",
          "action_full": "light.fill(direction=stronger)",
          "plan_queue": [
            {
              "status": "done",
              "label": "smile"
            },
            {
              "status": "pending",
              "label": "fill light"
            }
          ],
          "change_label": "Blind Retry of Step 2",
          "change_kind": "neutral",
          "change_desc": "Repeats unchanged fill light prompt without replanning."
        },
        {
          "round_label": "Round 4",
          "accepted": false,
          "is_stop": true,
          "badge": "Stop",
          "action_short": "Fixed list exhausted",
          "note": "Open-loop execution terminates after exhausting the precommitted action list.",
          "img": null,
          "video": null,
          "planner_reason": "The precommitted list is exhausted.",
          "action_full": "Fixed list exhausted",
          "plan_queue": [
            {
              "status": "done",
              "label": "smile"
            },
            {
              "status": "done",
              "label": "fill light"
            }
          ],
          "change_label": "Queue Exhausted → Stop",
          "change_kind": "muted",
          "change_desc": "Pre-committed list ends; framing & background left untouched."
        }
      ]
    },
    {
      "case_id": "05581",
      "track_label": "Open-ended",
      "benefit_group": "robust",
      "benefit_label": "Benefit II · Failure Resilience & Efficiency",
      "short_label": "05581 · Recovering from Failure",
      "headline": "Diagnosing unintended expression drift and rewriting into open-vocabulary pose constraints",
      "summary": "In Round 1, the closed-set primitive pose.arm_rest_side(side=right) causes unintended mouth/expression distortion and is rejected (F0). Observing this exact failure, SimShoot's adaptive Planner switches in Round 2 to an open-vocabulary pose.open(...) explicitly locking the original lips and pout—succeeding immediately and proceeding to smile and bokeh polish—whereas the fixed sequence repeats the closed-set primitive twice, fails both times, and leaves the raised arm unresolved.",
      "case_note": "Observe how Fixed blindly repeats the failing closed-set pose primitive twice and leaves the raised arm unfixed, whereas SimShoot diagnoses Round 1's mouth drift and rewrites it into an open-vocabulary pose constraint that succeeds immediately.",
      "initial_plan": [
        {
          "index": 1,
          "family": "pose",
          "label": "lower arm",
          "action": "pose.arm_rest_side(side=right)"
        },
        {
          "index": 2,
          "family": "expression",
          "label": "smile",
          "action": "expression.open(\"The person forms a small closed-lip smile with gently meeting lips while keeping both eyes di…\")"
        },
        {
          "index": 3,
          "family": "light",
          "label": "fill light",
          "action": "light.fill(direction=stronger)"
        }
      ],
      "fixed_tag": "Repeats failed pose 2× → drops pose, arm stays raised",
      "ours_tag": "Diagnoses mouth drift & rewrites pose; pivots to aperture",
      "input_img": "assets/media/img/5577b8287eb8c33b58a9-w760.webp",
      "feedback_final": "assets/media/img/4321267bce8ca941f40f-w760.webp",
      "fixed_final": "assets/media/img/67d245bef9474a73d504-w760.webp",
      "feedback_summary": "3 accepted edits (rewrote failed pose → smile → aperture)",
      "fixed_summary": "Arm pose failed 2×; skipped to smile & fill light",
      "feedback_stats": "3/7 accepted",
      "fixed_stats": "2/4 accepted",
      "feedback_steps": [
        {
          "round_label": "Round 1",
          "accepted": false,
          "is_stop": false,
          "badge": "Rejected (worse) → F0",
          "action_short": "pose.arm_rest_side(side=right)",
          "note": "F38 offers the strongest composition and completes the arm adjustment, but its expression change is facial drift and therefore fails the accep…",
          "img": "assets/media/img/5577b8287eb8c33b58a9-w540.webp",
          "video": "assets/media/vid/4d20fdb1d96c2c47ad2f.mp4",
          "planner_reason": "The raised arm is the strongest visible source of postural tension, and a simple arm adjustment is likely to work reliably. Establishing the body pose first also allows the next round to judge the expression in its final context.",
          "action_full": "pose.arm_rest_side(side=right)",
          "plan_queue": [
            {
              "status": "pending",
              "label": "lower arm"
            },
            {
              "status": "pending",
              "label": "smile"
            },
            {
              "status": "pending",
              "label": "fill light"
            }
          ],
          "change_label": "Shared Step 1",
          "change_kind": "neutral",
          "change_desc": "Same closed-set pose.arm_rest_side fails due to mouth drift → rejected."
        },
        {
          "round_label": "Round 2",
          "accepted": true,
          "is_stop": false,
          "badge": "Accepted · F38",
          "action_short": "pose.open(\"The person brings their own right arm into a relaxed position beside t…",
          "note": "F38 gives the most settled version of the requested pose: the raised sleeve no longer competes with the face, and the shoulder looks comfortab…",
          "img": "assets/media/img/4c8ac397f88192046e0c-w540.webp",
          "video": "assets/media/vid/79f5089992284f43ae25.mp4",
          "planner_reason": "The first video demonstrated that lowering the arm can improve the composition, but an unrelated mouth change prevented acceptance. This retry targets that specific failure while completing the pose adjustment before the planned expression and lighting edits.",
          "action_full": "pose.open(\"The person brings their own right arm into a relaxed position beside the torso with the hand below the waist, keeping the lips pushed forward in the original pout, the gaze at the camera, and the head and other arm unchanged.\")",
          "plan_queue": [
            {
              "status": "pending",
              "label": "lower arm"
            },
            {
              "status": "pending",
              "label": "smile"
            },
            {
              "status": "pending",
              "label": "fill light"
            }
          ],
          "change_label": "↻ Rewrote Primitive → Open-Vocab Pose",
          "change_kind": "rewritten",
          "change_desc": "Diagnoses R1 mouth drift; switches to pose.open(...) explicitly locking original pout & gaze → arm lowered cleanly!"
        },
        {
          "round_label": "Round 3",
          "accepted": true,
          "is_stop": false,
          "badge": "Accepted · F29",
          "action_short": "expression.closed_lip_smile()",
          "note": "F29 offers the most natural, welcoming expression while retaining the subject's playful character. Its smile visibly improves on CURRENT and c…",
          "img": "assets/media/img/4573bcb1cc673577129c-w540.webp",
          "video": "assets/media/vid/5b00d963fda0b8bd22a5.mp4",
          "planner_reason": "The successful pose adjustment makes the held pout the clearest remaining source of stiffness. A restrained closed-lip smile is a reliable expression change and should be established before refining the facial lighting.",
          "action_full": "expression.closed_lip_smile()",
          "plan_queue": [
            {
              "status": "done",
              "label": "lower arm"
            },
            {
              "status": "pending",
              "label": "smile"
            },
            {
              "status": "pending",
              "label": "fill light"
            }
          ],
          "change_label": "Continues to Planned Smile",
          "change_kind": "neutral",
          "change_desc": "With relaxed posture settled, executes closed-lip smile."
        },
        {
          "round_label": "Round 4",
          "accepted": false,
          "is_stop": false,
          "badge": "Rejected (off-target motion) → F0",
          "action_short": "light.fill(direction=stronger)",
          "note": "Keep CURRENT: none of the generated frames provides a clear photographic improvement through the requested shadow fill. The early change is of…",
          "img": "assets/media/img/4573bcb1cc673577129c-w540.webp",
          "video": "assets/media/vid/142929f6ce69999e0095.mp4",
          "planner_reason": "The pose and expression are now successful, but facial shadows still reduce the person's visual prominence. A restrained fill adjustment directly addresses that remaining weakness while preserving the composition and festive atmosphere.",
          "action_full": "light.fill(direction=stronger)",
          "plan_queue": [
            {
              "status": "done",
              "label": "lower arm"
            },
            {
              "status": "done",
              "label": "smile"
            },
            {
              "status": "pending",
              "label": "fill light"
            }
          ],
          "change_label": "Attempts Planned Fill Light",
          "change_kind": "neutral",
          "change_desc": "Fill light shifts warm highlights instead of shadows → rejected."
        },
        {
          "round_label": "Round 5",
          "accepted": false,
          "is_stop": false,
          "badge": "Rejected (off-target motion) → F0",
          "action_short": "light.fill(direction=stronger) (refined retry)",
          "note": "Keep CURRENT. F10 offers no clear photographic improvement, and subsequent frames strengthen highlights more than shadow detail, missing the r…",
          "img": "assets/media/img/4573bcb1cc673577129c-w540.webp",
          "video": "assets/media/vid/47e84ad1e0a3f1fffcbb.mp4",
          "planner_reason": "The accepted pose and expression already work. Facial shadow visibility is the remaining actionable weakness, and the required retry directly addresses the previous video's incorrect increase in warm directional highlights.",
          "action_full": "light.fill(direction=stronger) (refined retry)",
          "plan_queue": [
            {
              "status": "done",
              "label": "lower arm"
            },
            {
              "status": "done",
              "label": "smile"
            },
            {
              "status": "pending",
              "label": "fill light"
            }
          ],
          "change_label": "↻ Retry with Explicit Contrast Note",
          "change_kind": "rewritten",
          "change_desc": "Adds explicit note protecting warm highlights/smile while lifting shadows; still rejected."
        },
        {
          "round_label": "Round 6",
          "accepted": false,
          "is_stop": false,
          "badge": "Rejected (insufficient change) → F0",
          "action_short": "camera.aperture(direction=wider)",
          "note": "No generated frame provides a visible photographic improvement over CURRENT. The distracting background details remain similarly defined throu…",
          "img": "assets/media/img/4573bcb1cc673577129c-w540.webp",
          "video": "assets/media/vid/56dcc08df49deeeda62d.mp4",
          "planner_reason": "The pose and expression are resolved, and the unsuccessful fill step is exhausted. Moderate optical background softening addresses a separate visible distraction without requiring a new viewpoint or invented surroundings, and it belongs last in the session.",
          "action_full": "camera.aperture(direction=wider)",
          "plan_queue": [
            {
              "status": "done",
              "label": "lower arm"
            },
            {
              "status": "done",
              "label": "smile"
            },
            {
              "status": "dropped",
              "label": "fill light"
            },
            {
              "status": "pending",
              "label": "aperture"
            }
          ],
          "change_label": "⇄ Dropped Light → Added Aperture",
          "change_kind": "pivoted",
          "change_desc": "Drops exhausted fill light and adds camera.aperture(wider) to soften rear plates/shelves."
        },
        {
          "round_label": "Round 7",
          "accepted": true,
          "is_stop": false,
          "badge": "Accepted · F38",
          "action_short": "camera.aperture(direction=wider) (refined retry)",
          "note": "F38 provides the clearest subject separation without obscuring the environmental context. The face close-up retains sharp eyes and mouth, reco…",
          "img": "assets/media/img/4321267bce8ca941f40f-w540.webp",
          "video": "assets/media/vid/652b2995dc8d46d11d3b.mp4",
          "planner_reason": "Background competition remains a concrete weakness after the successful pose and expression edits. The first aperture attempt held everything stable but did not deliver visible separation, so one explicit retry is warranted as the final planned adjustment.",
          "action_full": "camera.aperture(direction=wider) (refined retry)",
          "plan_queue": [
            {
              "status": "done",
              "label": "lower arm"
            },
            {
              "status": "done",
              "label": "smile"
            },
            {
              "status": "dropped",
              "label": "fill light"
            },
            {
              "status": "pending",
              "label": "aperture"
            }
          ],
          "change_label": "↻ Aperture Retry with Focus Note",
          "change_kind": "rewritten",
          "change_desc": "Adds explicit note keeping eyes/face/sweater sharp while blurring rear dishes → accepted!"
        }
      ],
      "fixed_steps": [
        {
          "round_label": "Round 1",
          "accepted": false,
          "is_stop": false,
          "badge": "Rejected (worse) → F0",
          "action_short": "pose.arm_rest_side(side=right)",
          "note": "F38 offers the strongest composition and completes the arm adjustment, but its expression change is facial drift and therefore fails the accep…",
          "img": "assets/media/img/5577b8287eb8c33b58a9-w540.webp",
          "video": "assets/media/vid/4d20fdb1d96c2c47ad2f.mp4",
          "planner_reason": "The raised arm is the strongest visible source of postural tension, and a simple arm adjustment is likely to work reliably. Establishing the body pose first also allows the next round to judge the expression in its final context.",
          "action_full": "pose.arm_rest_side(side=right)",
          "plan_queue": [
            {
              "status": "pending",
              "label": "lower arm"
            },
            {
              "status": "pending",
              "label": "smile"
            },
            {
              "status": "pending",
              "label": "fill light"
            }
          ],
          "change_label": "Pre-committed Step 1 (Attempt 1)",
          "change_kind": "neutral",
          "change_desc": "Closed-set pose.arm_rest_side causes unintended mouth drift → rejected."
        },
        {
          "round_label": "Round 2",
          "accepted": false,
          "is_stop": false,
          "badge": "Rejected (worse) → F0",
          "action_short": "pose.arm_rest_side(side=right)",
          "note": "The later frames offer a more comfortable shoulder line, but their preservation drift touches the face: they change the expression that this s…",
          "img": "assets/media/img/5577b8287eb8c33b58a9-w540.webp",
          "video": "assets/media/vid/368ab5c80108de2aa3a7.mp4",
          "planner_reason": "Execute precommitted step 1, attempt 2.",
          "action_full": "pose.arm_rest_side(side=right)",
          "plan_queue": [
            {
              "status": "pending",
              "label": "lower arm"
            },
            {
              "status": "pending",
              "label": "smile"
            },
            {
              "status": "pending",
              "label": "fill light"
            }
          ],
          "change_label": "Blind Repeat of Exact Same Primitive",
          "change_kind": "warn",
          "change_desc": "Repeats identical pose.arm_rest_side without fixing mouth drift → rejected again & dropped!"
        },
        {
          "round_label": "Round 3",
          "accepted": true,
          "is_stop": false,
          "badge": "Accepted · F29",
          "action_short": "expression.open(\"The person forms a small closed-lip smile with gently meeting li…",
          "note": "F29 gives the portrait a warmer, more relaxed expression while retaining the person's playful character and recognizable facial features. The …",
          "img": "assets/media/img/96ecb03ab426ce274bab-w540.webp",
          "video": "assets/media/vid/addc4a8cf84b515f4f15.mp4",
          "planner_reason": "Execute precommitted step 2, attempt 1.",
          "action_full": "expression.open(\"The person forms a small closed-lip smile with gently meeting lips while keeping both eyes directed at the camera.\")",
          "plan_queue": [
            {
              "status": "dropped",
              "label": "lower arm"
            },
            {
              "status": "pending",
              "label": "smile"
            },
            {
              "status": "pending",
              "label": "fill light"
            }
          ],
          "change_label": "Pre-committed Step 2 (Arm Unresolved)",
          "change_kind": "neutral",
          "change_desc": "Moves on to smile while the raised sleeve/arm remains unfixed."
        },
        {
          "round_label": "Round 4",
          "accepted": true,
          "is_stop": false,
          "badge": "Accepted · F19",
          "action_short": "light.fill(direction=stronger)",
          "note": "F19 gives the face a visible but restrained lift, making the eyes and cheeks easier to read while preserving sharp facial features, natural mo…",
          "img": "assets/media/img/67d245bef9474a73d504-w540.webp",
          "video": "assets/media/vid/8b48d98f2d4dadb60328.mp4",
          "planner_reason": "Execute precommitted step 3, attempt 1.",
          "action_full": "light.fill(direction=stronger)",
          "plan_queue": [
            {
              "status": "dropped",
              "label": "lower arm"
            },
            {
              "status": "done",
              "label": "smile"
            },
            {
              "status": "pending",
              "label": "fill light"
            }
          ],
          "change_label": "Pre-committed Step 3",
          "change_kind": "neutral",
          "change_desc": "Executes fixed fill light."
        },
        {
          "round_label": "Round 5",
          "accepted": false,
          "is_stop": true,
          "badge": "Stop",
          "action_short": "Fixed list exhausted",
          "note": "Open-loop execution terminates after exhausting the precommitted action list.",
          "img": null,
          "video": null,
          "planner_reason": "The precommitted list is exhausted.",
          "action_full": "Fixed list exhausted",
          "plan_queue": [
            {
              "status": "dropped",
              "label": "lower arm"
            },
            {
              "status": "done",
              "label": "smile"
            },
            {
              "status": "done",
              "label": "fill light"
            }
          ],
          "change_label": "Queue Exhausted → Stop",
          "change_kind": "muted",
          "change_desc": "Terminates with original postural tension unresolved."
        }
      ]
    },
    {
      "case_id": "00680",
      "track_label": "Targeted",
      "benefit_group": "robust",
      "benefit_label": "Benefit II · Failure Resilience & Efficiency",
      "short_label": "00680 · Avoiding Redundant Edits",
      "headline": "Detecting an already-satisfied smile and stopping early to prevent over-editing",
      "summary": "While executing the first two pose edits (lowering the cup to chest height and turning the head upright), the subject naturally settles into a soft closed-lip smile. SimShoot inspects S2, recognizes that all requested edits are already satisfied, and stops cleanly—whereas the fixed plan blindly runs its pre-committed Round-3 expression edit, producing a noticeably stiffer smile.",
      "case_note": "Observe how SimShoot detects that Round 1 already softened the lips into a subtle smile, rewrites Round 2 to preserve it, and stops early after Round 2—avoiding Fixed's redundant Round-3 smile edit.",
      "initial_plan": [
        {
          "index": 1,
          "family": "pose",
          "label": "lower cup",
          "action": "pose.open(\"The person lowers their own right forearm until the cup rim is at mid-chest height, keeping t…\")"
        },
        {
          "index": 2,
          "family": "pose",
          "label": "turn head",
          "action": "pose.open(\"The person turns their head to face the camera, keeping the existing chin height, head tilt, …\")"
        },
        {
          "index": 3,
          "family": "expression",
          "label": "smile",
          "action": "expression.open(\"The person brings their lips gently together with both mouth corners slightly raised in a sub…\")"
        }
      ],
      "fixed_tag": "Blindly executes all 3 steps → redundant extra smile",
      "ours_tag": "Detects smile already met in S1 → rewrites R2 & stops early",
      "input_img": "assets/media/img/dd7e3a1ed07a1ed27693-w760.webp",
      "feedback_final": "assets/media/img/69494896d95940bb6643-w760.webp",
      "fixed_final": "assets/media/img/974ca32e4a95e63f532b-w760.webp",
      "feedback_summary": "2 edits → voluntary early stop (natural smile preserved)",
      "fixed_summary": "3 edits (redundant extra smile round → stiffer mouth)",
      "feedback_stats": "2/2 accepted",
      "fixed_stats": "3/3 accepted",
      "feedback_steps": [
        {
          "round_label": "Round 1",
          "accepted": true,
          "is_stop": false,
          "badge": "Accepted · F19",
          "action_short": "pose.open(\"The person lowers their own right forearm until the cup rim is at mid-…",
          "note": "F19 reaches the requested cup height with a natural upright hold and grip. It is a visible photographic improvement, and the subtle face and e…",
          "img": "assets/media/img/6d8255cdff3bbc5eee13-w540.webp",
          "video": "assets/media/vid/0727583e8c587981c707.mp4",
          "planner_reason": "Establishing the requested cup height first lets the subsequent head turn preserve a settled hand position, with only a small localized pose change and no changes to the camera or scene.",
          "action_full": "pose.open(\"The person lowers their own right forearm until the cup rim is at mid-chest height, keeping the cup upright in the same grip and the head, torso, and left arm unchanged.\")",
          "plan_queue": [
            {
              "status": "pending",
              "label": "lower cup"
            },
            {
              "status": "pending",
              "label": "turn head"
            },
            {
              "status": "pending",
              "label": "smile"
            }
          ],
          "change_label": "Shared Step 1",
          "change_kind": "neutral",
          "change_desc": "Lowers right forearm & cup to mid-chest height (mouth also settles gently)."
        },
        {
          "round_label": "Round 2",
          "accepted": true,
          "is_stop": false,
          "badge": "Accepted · F29",
          "action_short": "pose.open(\"The person brings the head upright to face the camera directly, keepin…",
          "note": "F29 completes the requested turn with an engaged, natural expression and sharp eyes and mouth. Its close-up preserves recognizable facial stru…",
          "img": "assets/media/img/69494896d95940bb6643-w540.webp",
          "video": "assets/media/vid/d6e9d6c7cbf7c50cb432.mp4",
          "planner_reason": "The head orientation is the only requested adjustment still incomplete. A focused head turn offers a clear improvement while preserving the cup height and slight smile already achieved.",
          "action_full": "pose.open(\"The person brings the head upright to face the camera directly, keeping the torso still, the cup upright at chest height in their own right hand, and the slight closed-lip smile unchanged.\")",
          "plan_queue": [
            {
              "status": "done",
              "label": "lower cup"
            },
            {
              "status": "pending",
              "label": "turn head"
            },
            {
              "status": "done",
              "label": "smile"
            }
          ],
          "change_label": "✓ Step 3 Already Met · Rewrote R2 & Stopped Early",
          "change_kind": "rewritten",
          "change_desc": "Detects a soft smile already formed in S1; marks Step 3 done, rewrites R2 to preserve it, and terminates after R2—skipping Fixed's redundant R3."
        },
        {
          "round_label": "Round 3",
          "accepted": false,
          "is_stop": true,
          "badge": "Stop",
          "action_short": "Voluntary stop",
          "note": "Planner verifies the current portrait and voluntarily terminates.",
          "img": null,
          "video": null,
          "planner_reason": "CURRENT satisfies all three authorized edits. Further changes offer no necessary improvement and would increase the risk of facial texture loss, identity drift, or alteration of properties the user explicitly asked to preserve.",
          "action_full": "Voluntary stop",
          "plan_queue": [
            {
              "status": "done",
              "label": "lower cup"
            },
            {
              "status": "done",
              "label": "turn head"
            },
            {
              "status": "done",
              "label": "smile"
            }
          ],
          "change_label": "⏹ Voluntary Early Stop (Skipped Step 3)",
          "change_kind": "stopped",
          "change_desc": "Verifies all 3 user goals are satisfied in S2; stops early to prevent over-editing and facial texture drift."
        }
      ],
      "fixed_steps": [
        {
          "round_label": "Round 1",
          "accepted": true,
          "is_stop": false,
          "badge": "Accepted · F19",
          "action_short": "pose.open(\"The person lowers their own right forearm until the cup rim is at mid-…",
          "note": "F19 reaches the requested cup height with a natural upright hold and grip. It is a visible photographic improvement, and the subtle face and e…",
          "img": "assets/media/img/6d8255cdff3bbc5eee13-w540.webp",
          "video": "assets/media/vid/0727583e8c587981c707.mp4",
          "planner_reason": "Establishing the requested cup height first lets the subsequent head turn preserve a settled hand position, with only a small localized pose change and no changes to the camera or scene.",
          "action_full": "pose.open(\"The person lowers their own right forearm until the cup rim is at mid-chest height, keeping the cup upright in the same grip and the head, torso, and left arm unchanged.\")",
          "plan_queue": [
            {
              "status": "pending",
              "label": "lower cup"
            },
            {
              "status": "pending",
              "label": "turn head"
            },
            {
              "status": "pending",
              "label": "smile"
            }
          ],
          "change_label": "Pre-committed Step 1",
          "change_kind": "neutral",
          "change_desc": "Lowers right forearm & cup to mid-chest height."
        },
        {
          "round_label": "Round 2",
          "accepted": true,
          "is_stop": false,
          "badge": "Accepted · F19",
          "action_short": "pose.open(\"The person turns their head to face the camera, keeping the existing c…",
          "note": "F19 delivers the requested camera-facing portrait with a natural expression and clear facial detail while most closely preserving the existing…",
          "img": "assets/media/img/3561c3bfbfbb89957abc-w540.webp",
          "video": "assets/media/vid/42f770cd119e21c326bd.mp4",
          "planner_reason": "Execute precommitted step 2, attempt 1.",
          "action_full": "pose.open(\"The person turns their head to face the camera, keeping the existing chin height, head tilt, parted lips, torso position, and both arms unchanged, with the upright cup in their own right hand at mid-chest height.\")",
          "plan_queue": [
            {
              "status": "done",
              "label": "lower cup"
            },
            {
              "status": "pending",
              "label": "turn head"
            },
            {
              "status": "pending",
              "label": "smile"
            }
          ],
          "change_label": "Pre-committed Step 2 (Stale Prompt)",
          "change_kind": "warn",
          "change_desc": "Uses stale pre-written prompt referencing 'parted lips' despite S1's softer mouth."
        },
        {
          "round_label": "Round 3",
          "accepted": true,
          "is_stop": false,
          "badge": "Accepted · F19",
          "action_short": "expression.open(\"The person brings their lips gently together with both mouth cor…",
          "note": "F19 provides the best balance: the lips are clearly closed and the mouth corners are gently raised, while the expression remains natural and s…",
          "img": "assets/media/img/974ca32e4a95e63f532b-w540.webp",
          "video": "assets/media/vid/2dd9e59893a22b60d82e.mp4",
          "planner_reason": "Execute precommitted step 3, attempt 1.",
          "action_full": "expression.open(\"The person brings their lips gently together with both mouth corners slightly raised in a subtle, natural closed-lip smile, keeping the eyes, gaze, brows, and head position unchanged.\")",
          "plan_queue": [
            {
              "status": "done",
              "label": "lower cup"
            },
            {
              "status": "done",
              "label": "turn head"
            },
            {
              "status": "pending",
              "label": "smile"
            }
          ],
          "change_label": "Redundant Pre-committed Step 3",
          "change_kind": "warn",
          "change_desc": "Blindly runs planned smile edit on an already-smiling face → stiffer mouth."
        },
        {
          "round_label": "Round 4",
          "accepted": false,
          "is_stop": true,
          "badge": "Stop",
          "action_short": "Fixed list exhausted",
          "note": "Open-loop execution terminates after exhausting the precommitted action list.",
          "img": null,
          "video": null,
          "planner_reason": "All precommitted steps in the fixed plan have been attempted.",
          "action_full": "Fixed list exhausted",
          "plan_queue": [
            {
              "status": "done",
              "label": "lower cup"
            },
            {
              "status": "done",
              "label": "turn head"
            },
            {
              "status": "done",
              "label": "smile"
            }
          ],
          "change_label": "Queue Exhausted → Stop",
          "change_kind": "muted",
          "change_desc": "All 3 fixed steps executed."
        }
      ]
    }
  ],
  "b4a_cases": [
    {
      "case_id": "00076",
      "track_label": "Targeted",
      "round_label": "R03",
      "adapter_label": "Camera Orbit",
      "headline": "Continuous camera elevation orbit with stable dining scene",
      "summary": "3D camera orbit exposes the sharpest physical gap between video simulation and 2D image editing: SimShoot rotates the camera smoothly across all 4 positions (6/6 strictly ordered), whereas both FLUX 3 and Qwen-Image 2.1 fail to produce consistent perspective shifts and are rejected (F0).",
      "action_id": "camera.orbit_elevation(direction=lower)",
      "h3_rank": "6/6 Ordered (0 Reversals)",
      "qwen_rank": "3/6 Ordered · Rejected",
      "arms": [
        {
          "name": "SimShoot (H3 + LoRA)",
          "is_ours": true,
          "selected": "F24",
          "frames": [
            {
              "label": "F0",
              "src": "assets/media/img/eb163ce110a3d0fa6b83-w760.webp"
            },
            {
              "label": "F10",
              "src": "assets/media/img/53d3a6553a56edfc0766-w760.webp"
            },
            {
              "label": "F19",
              "src": "assets/media/img/29a26c2710cc11c62a08-w760.webp"
            },
            {
              "label": "F29",
              "src": "assets/media/img/774739b9b30e458e11a9-w760.webp"
            },
            {
              "label": "F38",
              "src": "assets/media/img/86674275cf2508f953da-w760.webp"
            }
          ],
          "note": "Continuous 3D camera perspective shift across F0→F38 (refined and accepted at F24)."
        },
        {
          "name": "FLUX 3 Klein",
          "is_ours": false,
          "selected": "F0",
          "frames": [
            {
              "label": "F0",
              "src": "assets/media/img/eb163ce110a3d0fa6b83-w760.webp"
            },
            {
              "label": "F10",
              "src": "assets/media/img/38dbf52edeed8a6c07c0-w760.webp"
            },
            {
              "label": "F19",
              "src": "assets/media/img/17ecebc59b1400bcc012-w760.webp"
            },
            {
              "label": "F29",
              "src": "assets/media/img/9b4a91cd3c8c25ce7a4d-w760.webp"
            },
            {
              "label": "F38",
              "src": "assets/media/img/66fc143bd971e401e925-w760.webp"
            }
          ],
          "note": "Fails to realize consistent 3D perspective change across extent levels—Selector rejects (F0)."
        },
        {
          "name": "Qwen-Image 2.1",
          "is_ours": false,
          "selected": "F0",
          "frames": [
            {
              "label": "F0",
              "src": "assets/media/img/eb163ce110a3d0fa6b83-w760.webp"
            },
            {
              "label": "F10",
              "src": "assets/media/img/dc7b181b70c6f9a110ea-w760.webp"
            },
            {
              "label": "F19",
              "src": "assets/media/img/a87968ae6e3d2c2adb6b-w760.webp"
            },
            {
              "label": "F29",
              "src": "assets/media/img/266deb710e26a9d4d49f-w760.webp"
            },
            {
              "label": "F38",
              "src": "assets/media/img/2f59370b95ab477415db-w760.webp"
            }
          ],
          "note": "Flat plateau across F19–F38 with inconsistent geometry—Selector rejects (F0)."
        }
      ]
    },
    {
      "case_id": "05632",
      "track_label": "Targeted",
      "round_label": "R01",
      "adapter_label": "Camera Dolly",
      "headline": "Gradual optical-axis dolly-out vs. abrupt full-body jump",
      "summary": "SimShoot pulls the camera back smoothly in calibrated steps across F0→F38 (6/6 strictly ordered, accepted at F19) to open slight headroom while keeping the portrait framing intact; both FLUX 3 and Qwen-Image 2.1 jump abruptly at F10 to distant full-body overhead shots and are rejected (F0).",
      "action_id": "camera.dolly(direction=farther)",
      "h3_rank": "6/6 Ordered (0 Reversals)",
      "qwen_rank": "5/6 Ordered · Overshot → Rejected",
      "arms": [
        {
          "name": "SimShoot (H3 + LoRA)",
          "is_ours": true,
          "selected": "F19",
          "frames": [
            {
              "label": "F0",
              "src": "assets/media/img/cdeeb79bd2a914e73f78-w760.webp"
            },
            {
              "label": "F10",
              "src": "assets/media/img/01dd63eba84e089fb90a-w760.webp"
            },
            {
              "label": "F19",
              "src": "assets/media/img/66b23088d7bfd7134ffe-w760.webp"
            },
            {
              "label": "F29",
              "src": "assets/media/img/36093c62a3dcad0f590c-w760.webp"
            },
            {
              "label": "F38",
              "src": "assets/media/img/1f1bf05fd12fcff59ad9-w760.webp"
            }
          ],
          "note": "Smooth, monotonic 3D dolly-out across F0→F38 (selected at F19) opening balanced headroom while preserving portrait framing as the subject recedes naturally."
        },
        {
          "name": "FLUX 3 Klein",
          "is_ours": false,
          "selected": "F0",
          "frames": [
            {
              "label": "F0",
              "src": "assets/media/img/cdeeb79bd2a914e73f78-w760.webp"
            },
            {
              "label": "F10",
              "src": "assets/media/img/c2d3a536627a2590c7bf-w760.webp"
            },
            {
              "label": "F19",
              "src": "assets/media/img/b823e26362c5f5092a2c-w760.webp"
            },
            {
              "label": "F29",
              "src": "assets/media/img/75bc496ed2492c10a794-w760.webp"
            },
            {
              "label": "F38",
              "src": "assets/media/img/fc6300f470f80e45d20d-w760.webp"
            }
          ],
          "note": "Jumps abruptly to a distant full-body view at F10, stalls across F19–F29, and reverses slightly closer at F38—rejected (F0)."
        },
        {
          "name": "Qwen-Image 2.1",
          "is_ours": false,
          "selected": "F0",
          "frames": [
            {
              "label": "F0",
              "src": "assets/media/img/cdeeb79bd2a914e73f78-w760.webp"
            },
            {
              "label": "F10",
              "src": "assets/media/img/bc499f53bf559cc4de35-w760.webp"
            },
            {
              "label": "F19",
              "src": "assets/media/img/f334e41ee2f852ac0a59-w760.webp"
            },
            {
              "label": "F29",
              "src": "assets/media/img/0df9c6f6b373c0a0101a-w760.webp"
            },
            {
              "label": "F38",
              "src": "assets/media/img/282bdabff8974f23e1c6-w760.webp"
            }
          ],
          "note": "Collapses immediately at F10 into a distant full-body overhead shot far overshooting the requested framing—rejected (F0)."
        }
      ]
    },
    {
      "case_id": "02938",
      "track_label": "Targeted",
      "round_label": "R03",
      "adapter_label": "Camera Reframe",
      "headline": "Even lateral camera translation vs. early saturation and scale drift",
      "summary": "SimShoot translates the subject smoothly rightward at constant scale across F0→F38 (6/6 strictly ordered, refined to F15); FLUX 3 jumps past center at F10 and saturates across F19–F38, while Qwen-Image 2.1 couples the rightward jump with an unrequested zoom-out across F19–F38—both rejected (F0).",
      "action_id": "camera.reframe_x(direction=image_right)",
      "h3_rank": "6/6 Ordered (0 Reversals)",
      "qwen_rank": "5/6 Ordered · Scale Drift → Rejected",
      "arms": [
        {
          "name": "SimShoot (H3 + LoRA)",
          "is_ours": true,
          "selected": "F15",
          "frames": [
            {
              "label": "F0",
              "src": "assets/media/img/6b4305480ff4f4150c7a-w760.webp"
            },
            {
              "label": "F10",
              "src": "assets/media/img/2682e4e381c874de52b1-w760.webp"
            },
            {
              "label": "F19",
              "src": "assets/media/img/b0aeba4040ec2c9b9427-w760.webp"
            },
            {
              "label": "F29",
              "src": "assets/media/img/6895d7e0ab32743422c6-w760.webp"
            },
            {
              "label": "F38",
              "src": "assets/media/img/3430ce5d449d10536d08-w760.webp"
            }
          ],
          "note": "Evenly spaced horizontal translation across F0→F38 (refined and accepted at F15) with locked subject scale and snow pose."
        },
        {
          "name": "FLUX 3 Klein",
          "is_ours": false,
          "selected": "F0",
          "frames": [
            {
              "label": "F0",
              "src": "assets/media/img/6b4305480ff4f4150c7a-w760.webp"
            },
            {
              "label": "F10",
              "src": "assets/media/img/c80c52d5c054eb1c23b0-w760.webp"
            },
            {
              "label": "F19",
              "src": "assets/media/img/a1ad69db44ac0e2254d0-w760.webp"
            },
            {
              "label": "F29",
              "src": "assets/media/img/136b2ddda5d75d4b85f4-w760.webp"
            },
            {
              "label": "F38",
              "src": "assets/media/img/f02a094f4265002d88f4-w760.webp"
            }
          ],
          "note": "Overshoots past center at F10 and saturates at nearly identical positions across F19–F38—Selector rejects (F0)."
        },
        {
          "name": "Qwen-Image 2.1",
          "is_ours": false,
          "selected": "F0",
          "frames": [
            {
              "label": "F0",
              "src": "assets/media/img/6b4305480ff4f4150c7a-w760.webp"
            },
            {
              "label": "F10",
              "src": "assets/media/img/daecf897149cc1ca762b-w760.webp"
            },
            {
              "label": "F19",
              "src": "assets/media/img/cf8e224e0e0654722142-w760.webp"
            },
            {
              "label": "F29",
              "src": "assets/media/img/c08f35c61402f6948aaf-w760.webp"
            },
            {
              "label": "F38",
              "src": "assets/media/img/b6c3013f32ad1234949d-w760.webp"
            }
          ],
          "note": "Overshoots horizontally at F10 and shrinks the subject across F19–F38 by zooming out—Selector rejects (F0)."
        }
      ]
    },
    {
      "case_id": "00209",
      "track_label": "Targeted",
      "round_label": "R04",
      "adapter_label": "Camera Zoom",
      "headline": "Calibrated optical zoom-in vs. non-monotonic scale jumping",
      "summary": "SimShoot executes a smooth, continuous optical zoom-in across F0→F38 (6/6 strictly ordered, refined to F15); Qwen-Image 2.1 reverses the requested scale order on 5 out of 6 pairs (F38 wider than F10!).",
      "action_id": "camera.zoom(direction=in)",
      "h3_rank": "6/6 Ordered (0 Reversals)",
      "qwen_rank": "1/6 Ordered · 5 Reversals",
      "arms": [
        {
          "name": "SimShoot (H3 + LoRA)",
          "is_ours": true,
          "selected": "F15",
          "frames": [
            {
              "label": "F0",
              "src": "assets/media/img/2b3f19e4f447812585bf-w760.webp"
            },
            {
              "label": "F10",
              "src": "assets/media/img/650fd3b1514f17de50cc-w760.webp"
            },
            {
              "label": "F19",
              "src": "assets/media/img/d85fe4f0e487a1699e1e-w760.webp"
            },
            {
              "label": "F29",
              "src": "assets/media/img/ff7a65ee821855b9fca8-w760.webp"
            },
            {
              "label": "F38",
              "src": "assets/media/img/850b68c2e0f7ee7fc962-w760.webp"
            }
          ],
          "note": "Smooth optical focal-length progression (refined and selected at F15)."
        },
        {
          "name": "FLUX 3 Klein",
          "is_ours": false,
          "selected": "F19",
          "frames": [
            {
              "label": "F0",
              "src": "assets/media/img/2b3f19e4f447812585bf-w760.webp"
            },
            {
              "label": "F10",
              "src": "assets/media/img/60c41587d8930fb9dcaa-w760.webp"
            },
            {
              "label": "F19",
              "src": "assets/media/img/b833f2d3b37b5bd3a410-w760.webp"
            },
            {
              "label": "F29",
              "src": "assets/media/img/50fd69ae98863bdb406e-w760.webp"
            },
            {
              "label": "F38",
              "src": "assets/media/img/c2a15fe66de67e9e0e81-w760.webp"
            }
          ],
          "note": "Uneven scale jumps and subtle texture re-synthesis across independent prompts."
        },
        {
          "name": "Qwen-Image 2.1",
          "is_ours": false,
          "selected": "F29",
          "frames": [
            {
              "label": "F0",
              "src": "assets/media/img/2b3f19e4f447812585bf-w760.webp"
            },
            {
              "label": "F10",
              "src": "assets/media/img/4c93f154db62db44c34d-w760.webp"
            },
            {
              "label": "F19",
              "src": "assets/media/img/6e6b42f7e097cc7b8c84-w760.webp"
            },
            {
              "label": "F29",
              "src": "assets/media/img/60e7cb28591cfc26a734-w760.webp"
            },
            {
              "label": "F38",
              "src": "assets/media/img/080b346a25696780b794-w760.webp"
            }
          ],
          "note": "Inverted zoom extent (F38 < F19 < F29 < F10)—extent prompt fails as a monotonic scale dial."
        }
      ]
    },
    {
      "case_id": "05621",
      "track_label": "Open-ended",
      "round_label": "R05",
      "adapter_label": "Camera DoF",
      "headline": "Progressive aperture widening (background bokeh)",
      "summary": "SimShoot achieves perfect 6/6 monotonic bokeh progression from F10 to F38 while keeping the subject locked; Qwen-Image 2.1 reverses extent 5 out of 6 pairs (F29 sharper than F10!) with unstable re-rendering and is rejected (F0).",
      "action_id": "camera.aperture(direction=wider)",
      "h3_rank": "6/6 Ordered (0 Reversals)",
      "qwen_rank": "1/6 Ordered · 5 Reversals",
      "arms": [
        {
          "name": "SimShoot (H3 + LoRA)",
          "is_ours": true,
          "selected": "F29",
          "frames": [
            {
              "label": "F0",
              "src": "assets/media/img/5a14274c13ff64c9ff76-w760.webp"
            },
            {
              "label": "F10",
              "src": "assets/media/img/09ea5134bf8e6e00c5c5-w760.webp"
            },
            {
              "label": "F19",
              "src": "assets/media/img/d3c1b699de2dcf0ff647-w760.webp"
            },
            {
              "label": "F29",
              "src": "assets/media/img/5e0e2e9725bb68a74837-w760.webp"
            },
            {
              "label": "F38",
              "src": "assets/media/img/6da45a2905e3b64cc74e-w760.webp"
            }
          ],
          "note": "Smooth, physically consistent bokeh ramp from F0→F38 with locked facial and clothing detail."
        },
        {
          "name": "FLUX 3 Klein",
          "is_ours": false,
          "selected": "F22",
          "frames": [
            {
              "label": "F0",
              "src": "assets/media/img/5a14274c13ff64c9ff76-w760.webp"
            },
            {
              "label": "F10",
              "src": "assets/media/img/1f98d6fb0948ab82315b-w760.webp"
            },
            {
              "label": "F19",
              "src": "assets/media/img/aec3280e81f8339a8284-w760.webp"
            },
            {
              "label": "F29",
              "src": "assets/media/img/f6eeee30f6307995a1b9-w760.webp"
            },
            {
              "label": "F38",
              "src": "assets/media/img/8bda71a5c442796a6259-w760.webp"
            }
          ],
          "note": "Inconsistent blur strength and subtle re-synthesis texture shifts across independent extent prompts."
        },
        {
          "name": "Qwen-Image 2.1",
          "is_ours": false,
          "selected": "F0",
          "frames": [
            {
              "label": "F0",
              "src": "assets/media/img/5a14274c13ff64c9ff76-w760.webp"
            },
            {
              "label": "F10",
              "src": "assets/media/img/971e561e5df4ebabe7a2-w760.webp"
            },
            {
              "label": "F19",
              "src": "assets/media/img/fd9132b16112a0289d61-w760.webp"
            },
            {
              "label": "F29",
              "src": "assets/media/img/c73faaa68c7ca14a971c-w760.webp"
            },
            {
              "label": "F38",
              "src": "assets/media/img/723f9668aeb1bba72565-w760.webp"
            }
          ],
          "note": "Severe non-monotonic reversal (F29 < F38 < F19 < F10) and off-target shifts—rejected (F0)."
        }
      ]
    }
  ],
  "b4b_cases": [
    {
      "case_id": "00562",
      "track_label": "Open-ended",
      "short_label": "00562 · Night Waterfront Portrait",
      "headline": "Night Waterfront Portrait",
      "summary": "Compare hand anatomy, skin and dress cleanliness, and night-sky fidelity across rounds: FLUX 3 Klein fuses the fingers into malformed clasped hands with waxy orange skin, and Qwen-Image 2.1 accumulates blotchy arm discoloration, coarse sky grain, and streaky skirt noise, whereas SimShoot resolves the blurred hands cleanly while preserving satin sheen, clean night sky, and exact identity.",
      "arms": [
        {
          "name": "SimShoot (H3 + LoRA)",
          "is_ours": true,
          "summary_badge": "3 edits · Budget reached",
          "states": [
            {
              "state_label": "S0",
              "action_label": "Original Input",
              "outcome": "input",
              "src": "assets/media/img/cb7cc9413079b8cacd7d-w640.webp"
            },
            {
              "state_label": "S1",
              "action_label": "pose.hands_clasped_front()",
              "outcome": "accepted",
              "src": "assets/media/img/39ed94d4e9cfe9f76297-w640.webp"
            },
            {
              "state_label": "S2",
              "action_label": "expression.open(\"The person forms a gentle closed-lip smile, keeping the eyes directed toward the camera.\")",
              "outcome": "accepted",
              "src": "assets/media/img/4d3ab862fdab2b16fe2c-w640.webp"
            },
            {
              "state_label": "S3",
              "action_label": "light.key_side(side=image_left)",
              "outcome": "accepted",
              "src": "assets/media/img/e0ce5ba1ee029c1046c2-w640.webp"
            }
          ],
          "note": "3 edits · Resolves S0's motion-blurred hands cleanly, adds a gentle closed-lip smile and soft directional light, and preserves crisp satin folds, night sky, and identity."
        },
        {
          "name": "FLUX 3 Klein",
          "is_ours": false,
          "summary_badge": "3 edits · Budget reached",
          "states": [
            {
              "state_label": "S0",
              "action_label": "Original Input",
              "outcome": "input",
              "src": "assets/media/img/cb7cc9413079b8cacd7d-w640.webp"
            },
            {
              "state_label": "S1",
              "action_label": "camera.zoom(direction=in)",
              "outcome": "accepted",
              "src": "assets/media/img/2bf468525bbcd47796a9-w640.webp"
            },
            {
              "state_label": "S2",
              "action_label": "pose.hands_clasped_front()",
              "outcome": "accepted",
              "src": "assets/media/img/5fae8bae3bc2bf675603-w640.webp"
            },
            {
              "state_label": "S3",
              "action_label": "expression.closed_lip_smile()",
              "outcome": "accepted",
              "src": "assets/media/img/b23d36a63e7bd822d226-w640.webp"
            }
          ],
          "note": "3 edits · Fuses fingers into stubby malformed clasped hands, turns skin waxy warm-orange, and softens black satin texture."
        },
        {
          "name": "Qwen-Image 2.1",
          "is_ours": false,
          "summary_badge": "3 edits · Budget reached",
          "states": [
            {
              "state_label": "S0",
              "action_label": "Original Input",
              "outcome": "input",
              "src": "assets/media/img/cb7cc9413079b8cacd7d-w640.webp"
            },
            {
              "state_label": "S1",
              "action_label": "camera.zoom(direction=in)",
              "outcome": "accepted",
              "src": "assets/media/img/fdccf177e598f25c273f-w640.webp"
            },
            {
              "state_label": "S2",
              "action_label": "light.key_side(side=image_left) (refined retry)",
              "outcome": "accepted",
              "src": "assets/media/img/8ceaf451b56abe112837-w640.webp"
            },
            {
              "state_label": "S3",
              "action_label": "pose.open(\"The person rests their own right hand flat across the abdomen with relaxed fingers, keeping the left forearm and hand, head, torso and expression unchanged.\")",
              "outcome": "accepted",
              "src": "assets/media/img/88f9c7159b44fb5e71a5-w640.webp"
            }
          ],
          "note": "3 edits · Accumulates blotchy discoloration on the upper arm, coarse night-sky grain, streaky skirt noise, and harsh facial over-sharpening."
        }
      ]
    },
    {
      "case_id": "02456",
      "track_label": "Targeted",
      "short_label": "02456 · Birthday Cake Cafe",
      "headline": "Birthday Cake Cafe",
      "summary": "Look at facial identity, scene geometry, and wall cleanliness: FLUX 3 Klein zooms in, erases the pendant lamp and wall art, and drifts into a different generic face and cake, while Qwen-Image 2.1 smears dirty grey-brown blotches across the wall and crunches hair; SimShoot lowers the hand cleanly with spotless background and exact identity.",
      "arms": [
        {
          "name": "SimShoot (H3 + LoRA)",
          "is_ours": true,
          "summary_badge": "3 edits · Voluntary stop",
          "states": [
            {
              "state_label": "S0",
              "action_label": "Original Input",
              "outcome": "input",
              "src": "assets/media/img/86ac9e7fb1c85ffbede9-w640.webp"
            },
            {
              "state_label": "S1",
              "action_label": "camera.zoom(direction=in)",
              "outcome": "accepted",
              "src": "assets/media/img/816d73a481a13a3398bc-w640.webp"
            },
            {
              "state_label": "S2",
              "action_label": "pose.open(\"The person supports their own left cheek lightly with their own left fingertips beside the mouth, leaving the lips fully visible and keeping the head and their own right arm unchanged.\")",
              "outcome": "accepted",
              "src": "assets/media/img/28b5310ad6ee254d5ba2-w640.webp"
            },
            {
              "state_label": "S3",
              "action_label": "pose.open(\"The person brings their own right elbow closer to their waist while keeping their own right hand and lighter steady at the same candle, their torso still, and their own left fingertips against their left cheek.\")",
              "outcome": "accepted",
              "src": "assets/media/img/d035e63893274b350a9f-w640.webp"
            }
          ],
          "note": "3 edits · Lowers hand to reveal a gentle natural smile while keeping spotless wall, faithful identity, lamp, art, and cake intact."
        },
        {
          "name": "FLUX 3 Klein",
          "is_ours": false,
          "summary_badge": "3 edits · Voluntary stop",
          "states": [
            {
              "state_label": "S0",
              "action_label": "Original Input",
              "outcome": "input",
              "src": "assets/media/img/86ac9e7fb1c85ffbede9-w640.webp"
            },
            {
              "state_label": "S1",
              "action_label": "camera.zoom(direction=in)",
              "outcome": "accepted",
              "src": "assets/media/img/a89849f134d9ff505609-w640.webp"
            },
            {
              "state_label": "S2",
              "action_label": "pose.open(\"The person rests their own left fingertips lightly against their own left cheek, with the palm clear of the mouth, keeping the head and their own right arm unchanged.\")",
              "outcome": "accepted",
              "src": "assets/media/img/5c76c997718c8367fa31-w640.webp"
            },
            {
              "state_label": "S3",
              "action_label": "pose.open(\"The person brings their own right elbow closer to their waist while keeping the lighter aimed at the same candle and keeping the left hand and head unchanged.\")",
              "outcome": "accepted",
              "src": "assets/media/img/c78f18b8a74f9d0f0adf-w640.webp"
            }
          ],
          "note": "3 edits · Zooms in aggressively, erases hanging lamp and wall art, replaces facial identity with soft waxy skin, and mutates cake."
        },
        {
          "name": "Qwen-Image 2.1",
          "is_ours": false,
          "summary_badge": "2 edits · Voluntary stop",
          "states": [
            {
              "state_label": "S0",
              "action_label": "Original Input",
              "outcome": "input",
              "src": "assets/media/img/86ac9e7fb1c85ffbede9-w640.webp"
            },
            {
              "state_label": "S1",
              "action_label": "camera.zoom(direction=in)",
              "outcome": "accepted",
              "src": "assets/media/img/ea1d43f31dde4483f45a-w640.webp"
            },
            {
              "state_label": "S2",
              "action_label": "pose.open(\"The person moves their own left hand away from the mouth so the left fingertips rest lightly on their own left cheek beside the lips, keeping the mouth fully visible and the right arm unchanged.\")",
              "outcome": "accepted",
              "src": "assets/media/img/cf50042e2a7a54c1f8d3-w640.webp"
            }
          ],
          "note": "2 edits · Covers the beige wall in grey-brown mottled noise patches and applies harsh, crunchy sharpening to hair, skin, and cake."
        }
      ]
    },
    {
      "case_id": "05094",
      "track_label": "Open-ended",
      "short_label": "05094 · Car Window Grassland",
      "headline": "Car Window Grassland",
      "summary": "Check car interior structure, outdoor window scenery, and foreground hands across edits: FLUX 3 Klein replaces the outdoor grassland window with an opaque dark-brown wall and waxy skin, and Qwen-Image 2.1 erases the brown car ceiling into blown-out white sky while leaving the hands motion-blurred, whereas SimShoot rests the hands cleanly in the lap and keeps cabin geometry and golden grassland intact.",
      "arms": [
        {
          "name": "SimShoot (H3 + LoRA)",
          "is_ours": true,
          "summary_badge": "3 edits · Budget reached",
          "states": [
            {
              "state_label": "S0",
              "action_label": "Original Input",
              "outcome": "input",
              "src": "assets/media/img/de29783d286e1085eff6-w640.webp"
            },
            {
              "state_label": "S1",
              "action_label": "pose.hands_clasped_lap()",
              "outcome": "accepted",
              "src": "assets/media/img/f45d9d320464c7ea7653-w640.webp"
            },
            {
              "state_label": "S2",
              "action_label": "camera.reframe_y(direction=image_up) (refined retry)",
              "outcome": "accepted",
              "src": "assets/media/img/4ec0242ffdc8fd6bcc84-w640.webp"
            },
            {
              "state_label": "S3",
              "action_label": "light.background(direction=darker)",
              "outcome": "accepted",
              "src": "assets/media/img/6cb99684046056341c14-w640.webp"
            }
          ],
          "note": "3 edits · Settles the motion-blurred hands neatly in the lap while preserving the car headliner, window pillar, golden grassland, and faithful identity."
        },
        {
          "name": "FLUX 3 Klein",
          "is_ours": false,
          "summary_badge": "3 edits · Budget reached",
          "states": [
            {
              "state_label": "S0",
              "action_label": "Original Input",
              "outcome": "input",
              "src": "assets/media/img/de29783d286e1085eff6-w640.webp"
            },
            {
              "state_label": "S1",
              "action_label": "camera.zoom(direction=in)",
              "outcome": "accepted",
              "src": "assets/media/img/83a4058eeb70245cf431-w640.webp"
            },
            {
              "state_label": "S2",
              "action_label": "camera.zoom(direction=out) (refined retry)",
              "outcome": "accepted",
              "src": "assets/media/img/16d037f12bf482722821-w640.webp"
            },
            {
              "state_label": "S3",
              "action_label": "light.background(direction=darker)",
              "outcome": "accepted",
              "src": "assets/media/img/a62595f30ed5cc6a4624-w640.webp"
            }
          ],
          "note": "3 edits · Over-zooms then blows out the window before replacing the outdoor grassland scenery with an opaque dark-brown wall and waxy skin."
        },
        {
          "name": "Qwen-Image 2.1",
          "is_ours": false,
          "summary_badge": "2 edits · Voluntary stop",
          "states": [
            {
              "state_label": "S0",
              "action_label": "Original Input",
              "outcome": "input",
              "src": "assets/media/img/de29783d286e1085eff6-w640.webp"
            },
            {
              "state_label": "S1",
              "action_label": "camera.zoom(direction=in)",
              "outcome": "accepted",
              "src": "assets/media/img/441af2dbe6ff08f4f87b-w640.webp"
            },
            {
              "state_label": "S2",
              "action_label": "camera.zoom(direction=in) (refined retry)",
              "outcome": "accepted",
              "src": "assets/media/img/85c16b0f3ddcbe6b6865-w640.webp"
            }
          ],
          "note": "2 edits · Leaves the gesturing hands motion-blurred and erases the brown car ceiling into blown-out white sky with a severed window pillar."
        }
      ]
    },
    {
      "case_id": "00434",
      "track_label": "Targeted",
      "short_label": "00434 · White Cape Coat",
      "headline": "White Cape Coat",
      "summary": "Compare framing consistency, fabric cleanliness, and facial clarity against S0: FLUX 3 Klein shrinks the subject into dim lighting with a stiff elongated coat and tiny blurred face, and Qwen-Image 2.1 catastrophically corrupts coat, skin, and building textures with chromatic noise, while SimShoot keeps crisp fabric, clean architecture, and faithful identity.",
      "arms": [
        {
          "name": "SimShoot (H3 + LoRA)",
          "is_ours": true,
          "summary_badge": "3 edits · Voluntary stop",
          "states": [
            {
              "state_label": "S0",
              "action_label": "Original Input",
              "outcome": "input",
              "src": "assets/media/img/97b12850675e63598f60-w640.webp"
            },
            {
              "state_label": "S1",
              "action_label": "camera.dolly(direction=farther)",
              "outcome": "accepted",
              "src": "assets/media/img/e85cacf95a49b2c2ee18-w640.webp"
            },
            {
              "state_label": "S2",
              "action_label": "pose.open(\"The person rests their own right hand lightly at their own right side of the belt with relaxed fingers and a naturally bent elbow, keeping their left arm, torso, shoulders, and head unchanged.\")",
              "outcome": "accepted",
              "src": "assets/media/img/56f90d74b0d31c7aef5c-w640.webp"
            },
            {
              "state_label": "S3",
              "action_label": "expression.open(\"The person brings their lips gently together with both mouth corners remaining lifted, keeping their eyes, gaze, brows, and cheeks unchanged.\")",
              "outcome": "accepted",
              "src": "assets/media/img/8b13375d1092b970aa44-w640.webp"
            }
          ],
          "note": "3 edits · Preserves balanced framing, bright architectural tones, crisp white quilted coat, and exact identity with a calm smile."
        },
        {
          "name": "FLUX 3 Klein",
          "is_ours": false,
          "summary_badge": "3 edits · Voluntary stop",
          "states": [
            {
              "state_label": "S0",
              "action_label": "Original Input",
              "outcome": "input",
              "src": "assets/media/img/97b12850675e63598f60-w640.webp"
            },
            {
              "state_label": "S1",
              "action_label": "camera.dolly(direction=farther)",
              "outcome": "accepted",
              "src": "assets/media/img/56d569af66859f43bac6-w640.webp"
            },
            {
              "state_label": "S2",
              "action_label": "pose.open(\"The person rests their own right hand at their own right side of the belt with relaxed fingers and a naturally bent right elbow, keeping the right shoulder relaxed, the torso still and the other arm unchanged.\")",
              "outcome": "accepted",
              "src": "assets/media/img/95215811179a44e5c052-w640.webp"
            },
            {
              "state_label": "S3",
              "action_label": "expression.open(\"The person brings their lips gently together with both mouth corners remaining lifted in a natural closed-lip smile, keeping the eyes, gaze and brows unchanged.\")",
              "outcome": "accepted",
              "src": "assets/media/img/6291147ed393436bdc27-w640.webp"
            }
          ],
          "note": "3 edits · Collapses into an extreme distant zoom-out with dull flat grey lighting, stiff elongated coat, and tiny drifted face."
        },
        {
          "name": "Qwen-Image 2.1",
          "is_ours": false,
          "summary_badge": "3 edits · Voluntary stop",
          "states": [
            {
              "state_label": "S0",
              "action_label": "Original Input",
              "outcome": "input",
              "src": "assets/media/img/97b12850675e63598f60-w640.webp"
            },
            {
              "state_label": "S1",
              "action_label": "camera.dolly(direction=farther)",
              "outcome": "accepted",
              "src": "assets/media/img/ee307f57eb564daf8a8a-w640.webp"
            },
            {
              "state_label": "S2",
              "action_label": "pose.open(\"The person rests their own right hand lightly on the belt at their outer right waist, away from the buckle, with a naturally bent elbow, keeping the left arm, facial expression, and original photographic texture unchanged.\")",
              "outcome": "accepted",
              "src": "assets/media/img/2a80b5b853906f48631d-w640.webp"
            },
            {
              "state_label": "S3",
              "action_label": "expression.open(\"The person rests both lips gently together with the mouth corners lifted and no teeth visible, keeping the eyes, brows, gaze, facial contours, and existing skin texture unchanged without added sharpening or contrast.\")",
              "outcome": "accepted",
              "src": "assets/media/img/a0e17c7d8152d3e15ada-w640.webp"
            }
          ],
          "note": "3 edits · Breaks down across the full image with severe mosaic sharpening and chromatic noise on coat, face, and building facade."
        }
      ]
    }
  ],
  "full_runs": [
    {
      "case_id": "01080",
      "display_id": "Walkthrough 1",
      "track_label": "Targeted",
      "role_badge": "3 Valid Edits · Demonstration Walkthrough · Voluntary stop",
      "short_label": "Cafe Portrait",
      "stop_reason": "voluntary_stop",
      "headline": "Canonical 3-edit closed-loop reshoot matching the demonstration video and Figure 1",
      "summary": "Matches the demonstration video and paper Figure 1 end-to-end across three distinct adapters: cheek-support pose (R1 F38), partial-extent downward gaze (R2 F19), camera orbit with coarse-to-fine interval refinement on [F10–F19] → F17 (R3), and voluntary stopping (R4).",
      "goal_items": [
        {
          "id": "camera",
          "num": "A1",
          "family": "camera",
          "title": "Orbit left to clear wall camera",
          "detail": "Move camera left so the wall fixture no longer sits above the head.",
          "exec_round": "R3"
        },
        {
          "id": "pose",
          "num": "A2",
          "family": "pose",
          "title": "Rest fingertips on right cheek",
          "detail": "Move right hand from chin to cheek while keeping elbow on table.",
          "exec_round": "R1"
        },
        {
          "id": "expression",
          "num": "A3",
          "family": "expression",
          "title": "Look down at food basket",
          "detail": "Shift gaze naturally from camera toward the meal in front.",
          "exec_round": "R2"
        }
      ],
      "states": [
        {
          "index": 0,
          "short_label": "S0",
          "label": "S0 (Input)",
          "round": 0,
          "note": "Original portrait",
          "src": "assets/media/img/93afe223a49fb9d0a262-w720.webp"
        },
        {
          "index": 1,
          "short_label": "S1",
          "label": "S1",
          "round": 1,
          "note": "Pose · F38",
          "src": "assets/media/img/b077e83e0e15fae698d2-w720.webp"
        },
        {
          "index": 2,
          "short_label": "S2",
          "label": "S2",
          "round": 2,
          "note": "Gaze · F19",
          "src": "assets/media/img/89fe09a7e2def7e3845a-w720.webp"
        },
        {
          "index": 3,
          "short_label": "S3",
          "label": "S3 (Final)",
          "round": 3,
          "note": "Orbit · F17",
          "src": "assets/media/img/1a93ab48be1f6852e971-w720.webp"
        }
      ],
      "rounds": [
        {
          "round": 1,
          "is_stop": false,
          "accepted": true,
          "outcome": "accepted",
          "state_in": 0,
          "state_out": 1,
          "family": "pose",
          "adapter_label": "Pose LoRA",
          "refined": false,
          "refine_bracket": null,
          "selected_label": "F38",
          "selected_frame_idx": 38,
          "step_short": "Pose",
          "step_pill": "F38 ✓",
          "badge": "Accepted · F38",
          "action_id": "pose.open(\"The person rests their own right fingertips against their own right cheek, keeping their right elbow on the table, head still, mouth unchanged, and the other arm unchanged.\")",
          "action_chip": "pose.open(\"Rest right fingertips gently against right cheek, elbow on table\")",
          "planner_diag": "Hand under the chin looks slightly staged. Adjust the hand pose first before shifting gaze and orbiting the camera so person edits settle cleanly.",
          "checklist_state": [
            "pending",
            "active",
            "pending"
          ],
          "coarse_reason": "",
          "verdict_head": "Keep F38 as S1.",
          "verdict_body": "F29 barely touches the cheek, while F38 rests naturally with curved fingertips, planted elbow, and sharp facial features.",
          "coarse_frames": [
            {
              "label": "F0",
              "frame_index": 0,
              "src": "assets/media/img/93afe223a49fb9d0a262-w420.webp",
              "src_hi": "assets/media/img/93afe223a49fb9d0a262-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Current",
              "raw_note": "Unchanged round-start portrait (CURRENT)."
            },
            {
              "label": "F10",
              "frame_index": 10,
              "src": "assets/media/img/f352f9c1f4076a3016fb-w420.webp",
              "src_hi": "assets/media/img/f352f9c1f4076a3016fb-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Hand lifts",
              "raw_note": "The right hand has withdrawn slightly from beneath the chin but remains below the cheek; the head is slightly raised. The elbow and other arm remain in place."
            },
            {
              "label": "F19",
              "frame_index": 19,
              "src": "assets/media/img/2ff9899d02f3ab81d7a9-w420.webp",
              "src_hi": "assets/media/img/2ff9899d02f3ab81d7a9-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Nears cheek",
              "raw_note": "The right fingertips approach the lower outer cheek, although the hand still reads as moving into position rather than supporting it. The head is slightly raised, with the gaze and closed-mouth expression maintained."
            },
            {
              "label": "F29",
              "frame_index": 29,
              "src": "assets/media/img/fb53c56ca516c1ee9503-w420.webp",
              "src_hi": "assets/media/img/fb53c56ca516c1ee9503-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Light touch",
              "raw_note": "The right fingertips contact the upper outer cheek near the ear, with the elbow resting on the table. The gesture is natural, although the hand reads somewhat more as touching the cheek than supporting its weight."
            },
            {
              "label": "F38",
              "frame_index": 38,
              "src": "assets/media/img/b077e83e0e15fae698d2-w420.webp",
              "src_hi": "assets/media/img/b077e83e0e15fae698d2-w720.webp",
              "chosen": true,
              "in_bracket": false,
              "is_new": false,
              "tag": "Settled pose",
              "raw_note": "The right hand settles against the cheek, with gently curved fingertips along its outer edge and the lower hand providing support. The elbow remains on the table; a slight head tilt accompanies the settled gesture. Facial features remain sharp and recognizable."
            }
          ],
          "refine_frames": [],
          "video": "assets/media/vid/96cce8e5f8effff3f599.mp4",
          "retry_guidance": null
        },
        {
          "round": 2,
          "is_stop": false,
          "accepted": true,
          "outcome": "accepted",
          "state_in": 1,
          "state_out": 2,
          "family": "expression",
          "adapter_label": "Expression LoRA",
          "refined": false,
          "refine_bracket": null,
          "selected_label": "F19",
          "selected_frame_idx": 19,
          "step_short": "Gaze",
          "step_pill": "F19 ✓",
          "badge": "Accepted · F19",
          "action_id": "expression.open(\"The person directs both eyes downward toward the food basket immediately in front of them, keeping the head, brows, mouth, and right fingertips supporting the right cheek unchanged.\")",
          "action_chip": "expression.open(\"Direct both eyes downward toward the food basket\")",
          "planner_diag": "Cheek support is settled (S1), while her eyes still look at the lens. Redirect her gaze toward the meal while preserving the quiet mouth and hand contact.",
          "checklist_state": [
            "pending",
            "done",
            "active"
          ],
          "coarse_reason": "",
          "verdict_head": "Keep F19 as S2.",
          "verdict_body": "Downward gaze settles naturally on the basket by F19 with clearly open eyes and intact cheek support; later frames add no benefit.",
          "coarse_frames": [
            {
              "label": "F0",
              "frame_index": 0,
              "src": "assets/media/img/b077e83e0e15fae698d2-w420.webp",
              "src_hi": "assets/media/img/b077e83e0e15fae698d2-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Current",
              "raw_note": "Unchanged round-start portrait (CURRENT)."
            },
            {
              "label": "F10",
              "frame_index": 10,
              "src": "assets/media/img/093dcb565af5e8f19fd3-w420.webp",
              "src_hi": "assets/media/img/093dcb565af5e8f19fd3-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Gaze drops",
              "raw_note": "Both eyes turn downward toward the meal, with open eyelids and a relaxed expression. The supporting fingertips, mouth, and head tilt remain substantially unchanged, and facial features read sharply in the close-up."
            },
            {
              "label": "F19",
              "frame_index": 19,
              "src": "assets/media/img/89fe09a7e2def7e3845a-w420.webp",
              "src_hi": "assets/media/img/89fe09a7e2def7e3845a-w720.webp",
              "chosen": true,
              "in_bracket": false,
              "is_new": false,
              "tag": "Settled gaze",
              "raw_note": "The downward gaze settles toward the basket, creating a natural, quiet connection with the meal. Both eyes remain visibly open and aligned; cheek contact, relaxed brows, closed lips, facial structure, and fine detail are preserved."
            },
            {
              "label": "F29",
              "frame_index": 29,
              "src": "assets/media/img/0fd5ca4c93846c1f1c51-w420.webp",
              "src_hi": "assets/media/img/0fd5ca4c93846c1f1c51-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Lower lids",
              "raw_note": "The subject maintains essentially the same downward gaze as F19, with a marginally lower eyelid position. The cheek support, expression, clothing, scene, and sharp facial features remain consistent with CURRENT."
            },
            {
              "label": "F38",
              "frame_index": 38,
              "src": "assets/media/img/9d1c0326fc95372d213e-w420.webp",
              "src_hi": "assets/media/img/9d1c0326fc95372d213e-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Holds gaze",
              "raw_note": "The downward gaze holds with slightly more lowered eyelids, while both eyes remain open. The supported-cheek gesture and quiet mouth are retained, with no meaningful change to identity, framing, lighting, or scene detail."
            }
          ],
          "refine_frames": [],
          "video": "assets/media/vid/02b5f79062cf4c7fa688.mp4",
          "retry_guidance": null
        },
        {
          "round": 3,
          "is_stop": false,
          "accepted": true,
          "outcome": "accepted",
          "state_in": 2,
          "state_out": 3,
          "family": "camera",
          "adapter_label": "Orbit LoRA",
          "refined": true,
          "refine_bracket": [
            10,
            19
          ],
          "selected_label": "F17",
          "selected_frame_idx": 17,
          "step_short": "Orbit",
          "step_pill": "F17 ★",
          "badge": "Accepted · F17",
          "action_id": "camera.orbit_azimuth(direction=clockwise_from_above)",
          "action_chip": "camera.orbit_azimuth(direction=clockwise_from_above)",
          "planner_diag": "Pose and gaze are complete (S2), but the wall-mounted camera still sits directly above her head. Orbit left to clear the fixture cleanly.",
          "checklist_state": [
            "active",
            "done",
            "done"
          ],
          "coarse_reason": "F10 shifts the fixture slightly left while remaining above the hair, whereas F19 adds more viewpoint shift than needed. Sample 3 in-between frames on [F10–F19] from the same rollout.",
          "verdict_head": "Keep F17 as S3.",
          "verdict_body": "Fine sampling pinpoints F17—giving the wall fixture comfortable clearance from the head at a restrained angle while keeping pose, gaze, and subject scale intact.",
          "coarse_frames": [
            {
              "label": "F0",
              "frame_index": 0,
              "src": "assets/media/img/89fe09a7e2def7e3845a-w420.webp",
              "src_hi": "assets/media/img/89fe09a7e2def7e3845a-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Current",
              "raw_note": "Unchanged round-start portrait (CURRENT)."
            },
            {
              "label": "F10",
              "frame_index": 10,
              "src": "assets/media/img/8df8ec57100b5251cf9f-w420.webp",
              "src_hi": "assets/media/img/8df8ec57100b5251cf9f-w720.webp",
              "chosen": false,
              "in_bracket": true,
              "is_new": false,
              "tag": "Too subtle",
              "raw_note": "The camera has begun orbiting toward image-left; the security camera shifts slightly left of the crown and the subject gains a small change in viewpoint."
            },
            {
              "label": "F19",
              "frame_index": 19,
              "src": "assets/media/img/4495222cccca71bee30b-w420.webp",
              "src_hi": "assets/media/img/4495222cccca71bee30b-w720.webp",
              "chosen": false,
              "in_bracket": true,
              "is_new": false,
              "tag": "Clears head",
              "raw_note": "The orbit is clearly visible: the security camera sits distinctly to image-left of the head, with more of the exterior background revealed and a moderate three-quarter view of the subject."
            },
            {
              "label": "F29",
              "frame_index": 29,
              "src": "assets/media/img/4bfdfe594906a0d4e819-w420.webp",
              "src_hi": "assets/media/img/4bfdfe594906a0d4e819-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Overshoot",
              "raw_note": "The camera continues farther toward image-left; the security camera is well clear of the crown, the subject is more strongly three-quarter view, and substantially more of the railing and outdoor background appears."
            },
            {
              "label": "F38",
              "frame_index": 38,
              "src": "assets/media/img/517a7a818a5c2beb7cd1-w420.webp",
              "src_hi": "assets/media/img/517a7a818a5c2beb7cd1-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Strong angle",
              "raw_note": "The orbit reaches its strongest point, placing the fixture far to image-left and producing a pronounced side angle with a much larger shift of the background."
            }
          ],
          "refine_frames": [
            {
              "label": "F10",
              "frame_index": 10,
              "src": "assets/media/img/8df8ec57100b5251cf9f-w420.webp",
              "src_hi": "assets/media/img/8df8ec57100b5251cf9f-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Partial orbit",
              "raw_note": "A small orbit shifts the security camera left of the crown, although it remains above the hair. The cheek support, downward gaze, relaxed lips, and approximate framing scale remain unchanged."
            },
            {
              "label": "F12",
              "frame_index": 12,
              "src": "assets/media/img/fbe2c381f2d35c1a2120-w420.webp",
              "src_hi": "assets/media/img/fbe2c381f2d35c1a2120-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": true,
              "tag": "Over hair",
              "raw_note": "The fixture moves farther left relative to the crown, improving separation while remaining over the outer portion of the hair. Facial features remain sharp, and both arms and the food-directed gaze hold naturally."
            },
            {
              "label": "F15",
              "frame_index": 15,
              "src": "assets/media/img/416bc595d27db805b35f-w420.webp",
              "src_hi": "assets/media/img/416bc595d27db805b35f-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": true,
              "tag": "Clears crown",
              "raw_note": "The security camera is clearly offset to image-left of the crown. The modestly more oblique viewpoint preserves the person's identity, fingertip contact, elbow support, expression, and apparent size."
            },
            {
              "label": "F17",
              "frame_index": 17,
              "src": "assets/media/img/1a93ab48be1f6852e971-w420.webp",
              "src_hi": "assets/media/img/1a93ab48be1f6852e971-w720.webp",
              "chosen": true,
              "in_bracket": false,
              "is_new": true,
              "tag": "Ideal margin",
              "raw_note": "The fixture has a comfortable lateral separation from the upper head, with a restrained three-quarter viewpoint and balanced placement of the subject and meal. Eyes, lips, hair strands, and supporting fingers remain well defined; gaze and cheek contact are maintained."
            },
            {
              "label": "F19",
              "frame_index": 19,
              "src": "assets/media/img/4495222cccca71bee30b-w420.webp",
              "src_hi": "assets/media/img/4495222cccca71bee30b-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Stronger angle",
              "raw_note": "The orbit separates the fixture farther from the head and reveals more of the terrace at image-right. The face remains recognizable and sharp, and the supported pose is retained, but the stronger angle and greater rightward placement of the meal add no clear benefit over F17."
            }
          ],
          "video": "assets/media/vid/c12887254ffdbc7f0726.mp4",
          "retry_guidance": null
        },
        {
          "round": 4,
          "is_stop": true,
          "accepted": false,
          "outcome": "stop",
          "state_in": 3,
          "state_out": 3,
          "family": "stop",
          "adapter_label": "Action LoRA",
          "refined": false,
          "refine_bracket": null,
          "selected_label": "",
          "selected_frame_idx": null,
          "step_short": "Stop",
          "step_pill": "Voluntary stop",
          "badge": "Voluntary stop",
          "action_id": "",
          "action_chip": "Voluntary stop (deliver S3)",
          "planner_diag": "Orbit cleared the wall camera while preserving cheek support, downward gaze, and facial detail. All three edits are complete.",
          "checklist_state": [
            "done",
            "done",
            "done"
          ],
          "coarse_reason": "",
          "verdict_head": "Voluntary stop.",
          "verdict_body": "All requested edits verified; SimShoot terminates voluntarily and returns S3.",
          "coarse_frames": [],
          "refine_frames": [],
          "video": null,
          "retry_guidance": null
        }
      ],
      "final_summary": {
        "decision_badge": "Voluntary stop · 3/3 edits verified",
        "decision_tone": "ok",
        "headline": "Reshoot complete — voluntary stop.",
        "rationale": "Round 3's refined orbit frame F17 clears the wall-mounted security camera from above the crown with a restrained viewpoint change, preserving cheek support, downward gaze, and crisp facial detail. In Round 4, the Planner verifies all three edits and terminates voluntarily, delivering S3.",
        "checklist_state": [
          "done",
          "done",
          "done"
        ],
        "before_src": "assets/media/img/93afe223a49fb9d0a262-w720.webp",
        "after_src": "assets/media/img/1a93ab48be1f6852e971-w720.webp",
        "final_label": "S3"
      }
    },
    {
      "case_id": "05900",
      "display_id": "Walkthrough 2",
      "track_label": "Targeted",
      "role_badge": "3 Valid Edits · Rejection & Retry Recovery · Voluntary stop",
      "short_label": "Park Glasses Portrait",
      "stop_reason": "voluntary_stop",
      "headline": "End-to-end closed loop with interval refinement, F0 rejection, refined retry recovery, and voluntary stop",
      "summary": "Exercises every closed-loop mechanism in 3 valid edits: coarse interior hand reframing (R1 F19), interval refinement for a gentle smile (R2 F10–F19 → F12), F0 rejection of weak fill light (R3), recovery via a refined retry (R4 F29), and voluntary stopping (R5).",
      "goal_items": [
        {
          "id": "expression",
          "num": "A1",
          "family": "expression",
          "title": "Slight closed-mouth smile",
          "detail": "Gently lift both mouth corners without parting the lips.",
          "exec_round": "R2"
        },
        {
          "id": "pose",
          "num": "A2",
          "family": "pose",
          "title": "Bring right hand inside frame",
          "detail": "Move the raised right hand inward inside the left frame edge.",
          "exec_round": "R1"
        },
        {
          "id": "light",
          "num": "A3",
          "family": "light",
          "title": "Soft fill under eye sockets",
          "detail": "Add subtle near-lens fill beneath the glasses while keeping sunlight intact.",
          "exec_round": "R3–R4"
        }
      ],
      "states": [
        {
          "index": 0,
          "short_label": "S0",
          "label": "S0 (Input)",
          "round": 0,
          "note": "Original portrait",
          "src": "assets/media/img/8681153f51f9090c9b6c-w720.webp"
        },
        {
          "index": 1,
          "short_label": "S1",
          "label": "S1",
          "round": 1,
          "note": "Pose · F19",
          "src": "assets/media/img/bd873acebe29b24e47d3-w720.webp"
        },
        {
          "index": 2,
          "short_label": "S2",
          "label": "S2",
          "round": 2,
          "note": "Smile · F12",
          "src": "assets/media/img/4b47e8bee6ca5d42edd6-w720.webp"
        },
        {
          "index": 3,
          "short_label": "S3",
          "label": "S3 (Final)",
          "round": 4,
          "note": "Fill Light · F29",
          "src": "assets/media/img/24b02cbec809da0b8cf7-w720.webp"
        }
      ],
      "rounds": [
        {
          "round": 1,
          "is_stop": false,
          "accepted": true,
          "outcome": "accepted",
          "state_in": 0,
          "state_out": 1,
          "family": "pose",
          "adapter_label": "Pose LoRA",
          "refined": false,
          "refine_bracket": null,
          "selected_label": "F19",
          "selected_frame_idx": 19,
          "step_short": "Pose",
          "step_pill": "F19 ✓",
          "badge": "Accepted · F19",
          "action_id": "pose.open(\"The person brings their own right hand inward toward their body until the entire relaxed hand is comfortably inside the image-left edge, keeping the hand raised and the torso, head, and other arm unchanged.\")",
          "action_chip": "pose.open(\"Bring raised right hand inward inside left frame edge\")",
          "planner_diag": "The raised right hand is clipped at the image-left edge. Fix hand placement first before adjusting expression and eye-socket lighting.",
          "checklist_state": [
            "pending",
            "active",
            "pending"
          ],
          "coarse_reason": "",
          "verdict_head": "Keep F19 as S1.",
          "verdict_body": "F19 places the relaxed right hand comfortably inside the left edge while keeping identity, expression, and background intact; F29–F38 bend the arm too far inward.",
          "coarse_frames": [
            {
              "label": "F0",
              "frame_index": 0,
              "src": "assets/media/img/8681153f51f9090c9b6c-w420.webp",
              "src_hi": "assets/media/img/8681153f51f9090c9b6c-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Current",
              "raw_note": "Unchanged round-start portrait (CURRENT)."
            },
            {
              "label": "F10",
              "frame_index": 10,
              "src": "assets/media/img/0c849cf9388e6b062e49-w420.webp",
              "src_hi": "assets/media/img/0c849cf9388e6b062e49-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Enters edge",
              "raw_note": "The subject's raised right hand moves inward from the image-left edge and becomes fully visible, while the head, torso, opposite arm, expression, and scene remain essentially unchanged."
            },
            {
              "label": "F19",
              "frame_index": 19,
              "src": "assets/media/img/bd873acebe29b24e47d3-w420.webp",
              "src_hi": "assets/media/img/bd873acebe29b24e47d3-w720.webp",
              "chosen": true,
              "in_bracket": false,
              "is_new": false,
              "tag": "Ideal margin",
              "raw_note": "The raised right hand moves farther inward toward the body, with the fingers and hand clearly inside the image-left edge while retaining the raised gesture."
            },
            {
              "label": "F29",
              "frame_index": 29,
              "src": "assets/media/img/4f15c521a459506999a6-w420.webp",
              "src_hi": "assets/media/img/4f15c521a459506999a6-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Too inward",
              "raw_note": "The right hand moves substantially inward toward the shoulder, with a deeper arm bend than needed for the requested small adjustment."
            },
            {
              "label": "F38",
              "frame_index": 38,
              "src": "assets/media/img/059b5dd88997ce9b4e71-w420.webp",
              "src_hi": "assets/media/img/059b5dd88997ce9b4e71-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Over-bent",
              "raw_note": "The right hand remains far inward near the shoulder and the arm is held in an exaggerated bent position, beyond the requested comfortable margin."
            }
          ],
          "refine_frames": [],
          "video": "assets/media/vid/fef40f8490a86508a566.mp4",
          "retry_guidance": null
        },
        {
          "round": 2,
          "is_stop": false,
          "accepted": true,
          "outcome": "accepted",
          "state_in": 1,
          "state_out": 2,
          "family": "expression",
          "adapter_label": "Expression LoRA",
          "refined": true,
          "refine_bracket": [
            10,
            19
          ],
          "selected_label": "F12",
          "selected_frame_idx": 12,
          "step_short": "Smile",
          "step_pill": "F12 ★",
          "badge": "Accepted · F12",
          "action_id": "expression.open(\"The person gently lifts both mouth corners into a slight closed-mouth smile, keeping the eyes, gaze, jaw, head position, and facial structure unchanged.\")",
          "action_chip": "expression.open(\"Gently lift both mouth corners into a slight closed-mouth smile\")",
          "planner_diag": "Hand clipping is resolved (S1). The level mouth still reads reserved—add a subtle closed-mouth smile while preserving gaze and facial structure.",
          "checklist_state": [
            "active",
            "done",
            "pending"
          ],
          "coarse_reason": "F10 begins the subtle smile, while F19 is already stronger than requested. Sample 3 in-between frames on [F10–F19] from the same rollout.",
          "verdict_head": "Keep F12 as S2.",
          "verdict_body": "Fine sampling between F10 and F19 pinpoints F12—warm, naturally lifted corners with closed lips, avoiding the stronger cheek lift seen from F15 onward.",
          "coarse_frames": [
            {
              "label": "F0",
              "frame_index": 0,
              "src": "assets/media/img/bd873acebe29b24e47d3-w420.webp",
              "src_hi": "assets/media/img/bd873acebe29b24e47d3-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Current",
              "raw_note": "Unchanged round-start portrait (CURRENT)."
            },
            {
              "label": "F10",
              "frame_index": 10,
              "src": "assets/media/img/946c1e2cfd85b5413f4b-w420.webp",
              "src_hi": "assets/media/img/946c1e2cfd85b5413f4b-w720.webp",
              "chosen": false,
              "in_bracket": true,
              "is_new": false,
              "tag": "Subtle lift",
              "raw_note": "Both mouth corners lift slightly into a closed-mouth smile."
            },
            {
              "label": "F19",
              "frame_index": 19,
              "src": "assets/media/img/0794a702907a42252ea7-w420.webp",
              "src_hi": "assets/media/img/0794a702907a42252ea7-w720.webp",
              "chosen": false,
              "in_bracket": true,
              "is_new": false,
              "tag": "Stronger",
              "raw_note": "The closed-mouth smile is more clearly formed, with some lift in the cheeks."
            },
            {
              "label": "F29",
              "frame_index": 29,
              "src": "assets/media/img/c96bc1e4e9b2fb695268-w420.webp",
              "src_hi": "assets/media/img/c96bc1e4e9b2fb695268-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Cheeks lift",
              "raw_note": "The smile becomes more pronounced, with greater cheek lift and narrower-looking eyes."
            },
            {
              "label": "F38",
              "frame_index": 38,
              "src": "assets/media/img/f7643e999e7d8892c8fd-w420.webp",
              "src_hi": "assets/media/img/f7643e999e7d8892c8fd-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Too strong",
              "raw_note": "A pronounced closed-mouth smile holds, similar to F29."
            }
          ],
          "refine_frames": [
            {
              "label": "F10",
              "frame_index": 10,
              "src": "assets/media/img/946c1e2cfd85b5413f4b-w420.webp",
              "src_hi": "assets/media/img/946c1e2cfd85b5413f4b-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Subtle lift",
              "raw_note": "Both mouth corners lift into a clearly visible, relaxed closed-mouth smile while the hand and framing remain in place."
            },
            {
              "label": "F12",
              "frame_index": 12,
              "src": "assets/media/img/4b47e8bee6ca5d42edd6-w420.webp",
              "src_hi": "assets/media/img/4b47e8bee6ca5d42edd6-w720.webp",
              "chosen": true,
              "in_bracket": false,
              "is_new": true,
              "tag": "Gentle smile",
              "raw_note": "The slight closed-mouth smile becomes a little more defined and warm, with the gaze, jaw, head position, and hand unchanged."
            },
            {
              "label": "F15",
              "frame_index": 15,
              "src": "assets/media/img/0cc6cda4685b1c6d1cd5-w420.webp",
              "src_hi": "assets/media/img/0cc6cda4685b1c6d1cd5-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": true,
              "tag": "Fuller smile",
              "raw_note": "The mouth corners remain lifted in a natural closed-mouth smile, slightly stronger than F12."
            },
            {
              "label": "F17",
              "frame_index": 17,
              "src": "assets/media/img/7b5f9f8e48e9e58d2509-w420.webp",
              "src_hi": "assets/media/img/7b5f9f8e48e9e58d2509-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": true,
              "tag": "Expressive",
              "raw_note": "The closed-mouth smile is maintained with a modestly more expressive lift at both corners."
            },
            {
              "label": "F19",
              "frame_index": 19,
              "src": "assets/media/img/0794a702907a42252ea7-w420.webp",
              "src_hi": "assets/media/img/0794a702907a42252ea7-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Too strong",
              "raw_note": "The smile remains clearly present and closed-mouth, approaching a somewhat more pronounced expression than the requested subtle amount."
            }
          ],
          "video": "assets/media/vid/dff616d84e81d14fb209.mp4",
          "retry_guidance": null
        },
        {
          "round": 3,
          "is_stop": false,
          "accepted": false,
          "outcome": "rejected",
          "state_in": 2,
          "state_out": 2,
          "family": "light",
          "adapter_label": "Lighting LoRA",
          "refined": false,
          "refine_bracket": null,
          "selected_label": "F0",
          "selected_frame_idx": 0,
          "step_short": "Fill",
          "step_pill": "F0 ✕",
          "badge": "Rejected (insufficient change) → F0",
          "action_id": "light.fill(direction=stronger)",
          "action_chip": "light.fill(direction=stronger)",
          "planner_diag": "Pose and slight smile are complete (S2). Strong sunlight leaves the eye sockets behind the glasses dark—request gentle near-lens fill.",
          "checklist_state": [
            "done",
            "done",
            "rejected"
          ],
          "coarse_reason": "",
          "verdict_head": "Reject → Retain S2 (F0).",
          "verdict_body": "None of the simulated frames visibly opens the shadows beneath the glasses. Selector keeps S2 cleanly so the Planner can diagnose the stall and retry.",
          "coarse_frames": [
            {
              "label": "F0",
              "frame_index": 0,
              "src": "assets/media/img/4b47e8bee6ca5d42edd6-w420.webp",
              "src_hi": "assets/media/img/4b47e8bee6ca5d42edd6-w720.webp",
              "chosen": true,
              "in_bracket": false,
              "is_new": false,
              "tag": "Current",
              "raw_note": "Unchanged round-start portrait (CURRENT)."
            },
            {
              "label": "F10",
              "frame_index": 10,
              "src": "assets/media/img/9e0947069ecd51c41a84-w420.webp",
              "src_hi": "assets/media/img/9e0947069ecd51c41a84-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "No lift",
              "raw_note": "Negligible facial rendering variation; the eye sockets and shadows beneath the glasses remain essentially as dark as CURRENT."
            },
            {
              "label": "F19",
              "frame_index": 19,
              "src": "assets/media/img/e0eddfcd70223c79c4d0-w420.webp",
              "src_hi": "assets/media/img/e0eddfcd70223c79c4d0-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Nearly flat",
              "raw_note": "The slight smile, gaze, raised hand, and framing remain stable. There is no clearly visible opening of the eye shadows or improvement in eye detail."
            },
            {
              "label": "F29",
              "frame_index": 29,
              "src": "assets/media/img/f47578b9f54fbd23794d-w420.webp",
              "src_hi": "assets/media/img/f47578b9f54fbd23794d-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Still dark",
              "raw_note": "Small tonal variations do not visibly reduce facial shadow contrast. The glasses and eye sockets retain the same dark appearance."
            },
            {
              "label": "F38",
              "frame_index": 38,
              "src": "assets/media/img/2a2b1bbb74c7b4d8bc1e-w420.webp",
              "src_hi": "assets/media/img/2a2b1bbb74c7b4d8bc1e-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Unchanged",
              "raw_note": "The final frame remains close to CURRENT, with the same strong sunlight and persistent eye-socket shadows rather than a clearly added soft fill."
            }
          ],
          "refine_frames": [],
          "video": "assets/media/vid/845fce15d273d586fdca.mp4",
          "retry_guidance": null
        },
        {
          "round": 4,
          "is_stop": false,
          "accepted": true,
          "outcome": "accepted",
          "state_in": 2,
          "state_out": 3,
          "family": "light",
          "adapter_label": "Lighting LoRA",
          "refined": false,
          "refine_bracket": null,
          "selected_label": "F29",
          "selected_frame_idx": 29,
          "step_short": "Retry",
          "step_pill": "F29 ✓",
          "badge": "Accepted · F29",
          "action_id": "light.fill(direction=stronger) (refined retry)",
          "action_chip": "light.fill(direction=stronger)",
          "planner_diag": "Round 3 preserved S2 cleanly but did not visibly lift eye-socket shadows. Retry fill light with refined guidance targeting the shadowed eye sockets.",
          "checklist_state": [
            "done",
            "done",
            "retry"
          ],
          "coarse_reason": "",
          "verdict_head": "Keep F29 as S3.",
          "verdict_body": "F29 visibly reveals eye detail beneath the glasses while retaining natural sunlit modeling, glasses reflections, and the earlier pose and smile edits.",
          "coarse_frames": [
            {
              "label": "F0",
              "frame_index": 0,
              "src": "assets/media/img/4b47e8bee6ca5d42edd6-w420.webp",
              "src_hi": "assets/media/img/4b47e8bee6ca5d42edd6-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Current",
              "raw_note": "Unchanged round-start portrait (CURRENT)."
            },
            {
              "label": "F10",
              "frame_index": 10,
              "src": "assets/media/img/fada2b7515a3be14713c-w420.webp",
              "src_hi": "assets/media/img/fada2b7515a3be14713c-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Tiny lift",
              "raw_note": "Facial shadows are only marginally lighter, with no readily visible improvement in eye detail. The smile, hand, glasses, clothing, and background remain stable."
            },
            {
              "label": "F19",
              "frame_index": 19,
              "src": "assets/media/img/7ce72548fce9d8540dfd-w420.webp",
              "src_hi": "assets/media/img/7ce72548fce9d8540dfd-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Opening up",
              "raw_note": "A modest lift beneath the glasses and across the shaded face begins to reveal more eye detail. Strong sunlight and natural facial modeling remain evident."
            },
            {
              "label": "F29",
              "frame_index": 29,
              "src": "assets/media/img/24b02cbec809da0b8cf7-w420.webp",
              "src_hi": "assets/media/img/24b02cbec809da0b8cf7-w720.webp",
              "chosen": true,
              "in_bracket": false,
              "is_new": false,
              "tag": "Clear eyes",
              "raw_note": "Both eye sockets have a small but visible shadow lift, making the eyes easier to read without eliminating the glasses shadows. The accepted expression and hand position remain stable, and facial features stay sharp."
            },
            {
              "label": "F38",
              "frame_index": 38,
              "src": "assets/media/img/4ff39f89ed1d5370bef2-w420.webp",
              "src_hi": "assets/media/img/4ff39f89ed1d5370bef2-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Flatter face",
              "raw_note": "The soft shadow lift holds at approximately the F29 level, with slightly more general facial brightness but little additional eye detail. Identity, expression, pose, framing, and scene remain consistent."
            }
          ],
          "refine_frames": [],
          "video": "assets/media/vid/c220d66dba8d355bc3a0.mp4",
          "retry_guidance": "Both eye sockets beneath the glasses have visibly brighter shadow detail from soft near-lens fill, while sunlit skin and background retain their existing brightness."
        },
        {
          "round": 5,
          "is_stop": true,
          "accepted": false,
          "outcome": "stop",
          "state_in": 3,
          "state_out": 3,
          "family": "stop",
          "adapter_label": "Action LoRA",
          "refined": false,
          "refine_bracket": null,
          "selected_label": "",
          "selected_frame_idx": null,
          "step_short": "Stop",
          "step_pill": "Voluntary stop",
          "badge": "Voluntary stop",
          "action_id": "",
          "action_chip": "Voluntary stop (deliver S3)",
          "planner_diag": "The fill retry brightened both eye sockets while preserving sunlight, pose, smile, and identity. All three requested edits are complete.",
          "checklist_state": [
            "done",
            "done",
            "done"
          ],
          "coarse_reason": "",
          "verdict_head": "Voluntary stop.",
          "verdict_body": "All requested edits verified across the portrait; SimShoot stops voluntarily and delivers S3.",
          "coarse_frames": [],
          "refine_frames": [],
          "video": null,
          "retry_guidance": null
        }
      ],
      "final_summary": {
        "decision_badge": "Voluntary stop · 3/3 edits verified",
        "decision_tone": "ok",
        "headline": "Reshoot complete — voluntary stop.",
        "rationale": "The Round 4 fill retry brightened both eye sockets while keeping natural sunlight, glasses reflections, hand framing, and smile intact. In Round 5, the Planner verifies all three edits and terminates voluntarily, delivering S3.",
        "checklist_state": [
          "done",
          "done",
          "done"
        ],
        "before_src": "assets/media/img/8681153f51f9090c9b6c-w720.webp",
        "after_src": "assets/media/img/24b02cbec809da0b8cf7-w720.webp",
        "final_label": "S3"
      }
    },
    {
      "case_id": "05541",
      "display_id": "Walkthrough 3",
      "track_label": "Targeted",
      "role_badge": "3 Valid Edits · Pose + Smile + Reframe · Voluntary stop",
      "short_label": "Lakeside Portrait",
      "stop_reason": "voluntary_stop",
      "headline": "Clean 3-edit lakeside rescue: head tilt, relaxed closed-lip smile, and refined vertical reframing",
      "summary": "Rescues an off-balance lakeside snapshot across three zero-rejection rounds: understated head tilt (R1 F29), relaxed closed-lip smile (R2 F29), coarse-to-fine vertical reframing on [F10–F19] → F17 to trim excess overhead canopy (R3), and voluntary stopping (R4).",
      "goal_items": [
        {
          "id": "camera",
          "num": "A1",
          "family": "camera",
          "title": "Trim excess overhead canopy",
          "detail": "Shift framing downward slightly for balanced lakeside headroom.",
          "exec_round": "R3"
        },
        {
          "id": "expression",
          "num": "A2",
          "family": "expression",
          "title": "Relaxed closed-lip smile",
          "detail": "Lift both mouth corners subtly into a warm, natural smile.",
          "exec_round": "R2"
        },
        {
          "id": "pose",
          "num": "A3",
          "family": "pose",
          "title": "Gentle head tilt left",
          "detail": "Tilt head slightly toward her left shoulder while keeping torso still.",
          "exec_round": "R1"
        }
      ],
      "states": [
        {
          "index": 0,
          "short_label": "S0",
          "label": "S0 (Input)",
          "round": 0,
          "note": "Original portrait",
          "src": "assets/media/img/8d47990d1a2b5757e58d-w720.webp"
        },
        {
          "index": 1,
          "short_label": "S1",
          "label": "S1",
          "round": 1,
          "note": "Head Tilt · F29",
          "src": "assets/media/img/15ed0865b10eeaa0aee5-w720.webp"
        },
        {
          "index": 2,
          "short_label": "S2",
          "label": "S2",
          "round": 2,
          "note": "Smile · F29",
          "src": "assets/media/img/264816558291f59f2b73-w720.webp"
        },
        {
          "index": 3,
          "short_label": "S3",
          "label": "S3 (Final)",
          "round": 3,
          "note": "Reframe · F17",
          "src": "assets/media/img/dde1b39f7452ec58930b-w720.webp"
        }
      ],
      "rounds": [
        {
          "round": 1,
          "is_stop": false,
          "accepted": true,
          "outcome": "accepted",
          "state_in": 0,
          "state_out": 1,
          "family": "pose",
          "adapter_label": "Pose LoRA",
          "refined": false,
          "refine_bracket": null,
          "selected_label": "F29",
          "selected_frame_idx": 29,
          "step_short": "Head Tilt",
          "step_pill": "F29 ✓",
          "badge": "Accepted · F29",
          "action_id": "pose.head_tilt(side=left)",
          "action_chip": "pose.head_tilt(side=left)",
          "planner_diag": "Her head sits stiffly upright. Apply a subtle, natural tilt toward her left shoulder first while keeping shoulders, torso, and framing steady.",
          "checklist_state": [
            "pending",
            "pending",
            "active"
          ],
          "coarse_reason": "",
          "verdict_head": "Keep F29 as S1.",
          "verdict_body": "F29 delivers a clear yet understated head tilt with stable shoulders, crisp eyes, and natural hair motion; F38 tilts further than needed.",
          "coarse_frames": [
            {
              "label": "F0",
              "frame_index": 0,
              "src": "assets/media/img/8d47990d1a2b5757e58d-w420.webp",
              "src_hi": "assets/media/img/8d47990d1a2b5757e58d-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Current",
              "raw_note": "Unchanged round-start portrait (CURRENT)."
            },
            {
              "label": "F10",
              "frame_index": 10,
              "src": "assets/media/img/b5d97e91b95c75ed2c84-w420.webp",
              "src_hi": "assets/media/img/b5d97e91b95c75ed2c84-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Barely tilted",
              "raw_note": "The head moves slightly toward her left shoulder, but the tilt remains barely apparent. Her expression, shoulders and surroundings remain stable, and the face retains clear detail."
            },
            {
              "label": "F19",
              "frame_index": 19,
              "src": "assets/media/img/1460520f04c2acfdc8be-w420.webp",
              "src_hi": "assets/media/img/1460520f04c2acfdc8be-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Modest tilt",
              "raw_note": "A modest tilt toward image-right is visible in the eye line and head angle. Her gaze and existing closed-mouth expression remain natural, with facial features, hair and clothing preserved."
            },
            {
              "label": "F29",
              "frame_index": 29,
              "src": "assets/media/img/15ed0865b10eeaa0aee5-w420.webp",
              "src_hi": "assets/media/img/15ed0865b10eeaa0aee5-w720.webp",
              "chosen": true,
              "in_bracket": false,
              "is_new": false,
              "tag": "Gentle tilt",
              "raw_note": "The head has a clear, gentle tilt toward her own left shoulder, giving the portrait a more relaxed feeling. The torso and shoulders remain still, and the close-up preserves sharp eyes, recognizable facial structure and photographic skin texture."
            },
            {
              "label": "F38",
              "frame_index": 38,
              "src": "assets/media/img/c31ec525fe15687828a9-w420.webp",
              "src_hi": "assets/media/img/c31ec525fe15687828a9-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Stronger tilt",
              "raw_note": "The requested tilt becomes slightly stronger than at F29 while retaining her gaze, expression and identity. Hair follows the head naturally, with no conspicuous redrawing, facial distortion or change to the scene."
            }
          ],
          "refine_frames": [],
          "video": "assets/media/vid/4b8763bafbcba2e3712f.mp4",
          "retry_guidance": null
        },
        {
          "round": 2,
          "is_stop": false,
          "accepted": true,
          "outcome": "accepted",
          "state_in": 1,
          "state_out": 2,
          "family": "expression",
          "adapter_label": "Expression LoRA",
          "refined": false,
          "refine_bracket": null,
          "selected_label": "F29",
          "selected_frame_idx": 29,
          "step_short": "Smile",
          "step_pill": "F29 ✓",
          "badge": "Accepted · F29",
          "action_id": "expression.open(\"The person lifts both mouth corners slightly into a relaxed closed-lip smile, keeping the jaw relaxed and the eyes, brows and gaze unchanged.\")",
          "action_chip": "expression.open(\"Lift both mouth corners into a relaxed closed-lip smile\")",
          "planner_diag": "Head tilt succeeded (S1), while her expression remains reserved. Lift both mouth corners gently into a relaxed closed-lip smile.",
          "checklist_state": [
            "pending",
            "active",
            "done"
          ],
          "coarse_reason": "",
          "verdict_head": "Keep F29 as S2.",
          "verdict_body": "F29 achieves a warm, natural closed-lip smile while keeping her jaw relaxed, head tilt intact, and facial features razor-sharp; F38 adds no further gain.",
          "coarse_frames": [
            {
              "label": "F0",
              "frame_index": 0,
              "src": "assets/media/img/15ed0865b10eeaa0aee5-w420.webp",
              "src_hi": "assets/media/img/15ed0865b10eeaa0aee5-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Current",
              "raw_note": "Unchanged round-start portrait (CURRENT)."
            },
            {
              "label": "F10",
              "frame_index": 10,
              "src": "assets/media/img/822134cb4e369885260c-w420.webp",
              "src_hi": "assets/media/img/822134cb4e369885260c-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Slight warmth",
              "raw_note": "Both mouth corners rise slightly, giving her expression a little more warmth. Lips remain closed, with minimal cheek movement and the existing head tilt preserved."
            },
            {
              "label": "F19",
              "frame_index": 19,
              "src": "assets/media/img/947b5d6054a93e698818-w420.webp",
              "src_hi": "assets/media/img/947b5d6054a93e698818-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Gentle smile",
              "raw_note": "A clear, gentle closed-lip smile appears with a small natural cheek lift. Her eyes remain open and detailed, with gaze, brows and facial proportions preserved."
            },
            {
              "label": "F29",
              "frame_index": 29,
              "src": "assets/media/img/264816558291f59f2b73-w420.webp",
              "src_hi": "assets/media/img/264816558291f59f2b73-w720.webp",
              "chosen": true,
              "in_bracket": false,
              "is_new": false,
              "tag": "Relaxed smile",
              "raw_note": "The mouth corners lift a little further into a warm, relaxed smile with subtle cheek creases. The jaw stays relaxed, lips stay closed, and the accepted head tilt, eye openings and gaze remain consistent."
            },
            {
              "label": "F38",
              "frame_index": 38,
              "src": "assets/media/img/cbf3c5f5a9689651026f-w420.webp",
              "src_hi": "assets/media/img/cbf3c5f5a9689651026f-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Holds smile",
              "raw_note": "The smile holds close to F29, with slightly more pronounced cheek creasing. Identity, facial detail, head tilt, clothing, framing and illumination remain consistent."
            }
          ],
          "refine_frames": [],
          "video": "assets/media/vid/26155af1f3e63b31786b.mp4",
          "retry_guidance": null
        },
        {
          "round": 3,
          "is_stop": false,
          "accepted": true,
          "outcome": "accepted",
          "state_in": 2,
          "state_out": 3,
          "family": "camera",
          "adapter_label": "Translate LoRA",
          "refined": true,
          "refine_bracket": [
            10,
            19
          ],
          "selected_label": "F17",
          "selected_frame_idx": 17,
          "step_short": "Reframe",
          "step_pill": "F17 ★",
          "badge": "Accepted · F17",
          "action_id": "camera.reframe_y(direction=image_up)",
          "action_chip": "camera.reframe_y(direction=image_up)",
          "planner_diag": "Pose and smile are complete (S2), leaving excess tree canopy and sky overhead. Reframe slightly upward to balance the lakeside composition.",
          "checklist_state": [
            "active",
            "done",
            "done"
          ],
          "coarse_reason": "F10 barely moves the framing (~3%), while F19 already shifts ~15% and slightly reduces head tilt. Refine [F10–F19] from the same rollout.",
          "verdict_head": "Keep F17 as S3.",
          "verdict_body": "Fine sampling selects F17—trimming overhead canopy cleanly with comfortable headroom while preserving subject scale, head tilt, and smile.",
          "coarse_frames": [
            {
              "label": "F0",
              "frame_index": 0,
              "src": "assets/media/img/264816558291f59f2b73-w420.webp",
              "src_hi": "assets/media/img/264816558291f59f2b73-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Current",
              "raw_note": "Unchanged round-start portrait (CURRENT)."
            },
            {
              "label": "F10",
              "frame_index": 10,
              "src": "assets/media/img/5386c0f954ea7ab090c7-w420.webp",
              "src_hi": "assets/media/img/5386c0f954ea7ab090c7-w720.webp",
              "chosen": false,
              "in_bracket": true,
              "is_new": false,
              "tag": "Too subtle",
              "raw_note": "She sits approximately 3% higher at essentially the same scale, with slightly less overhead scenery and more coat visible below. Her accepted smile, head tilt, direct gaze and facial detail remain consistent."
            },
            {
              "label": "F19",
              "frame_index": 19,
              "src": "assets/media/img/7e0b2c00054088bf1cd8-w420.webp",
              "src_hi": "assets/media/img/7e0b2c00054088bf1cd8-w720.webp",
              "chosen": false,
              "in_bracket": true,
              "is_new": false,
              "tag": "Strong shift",
              "raw_note": "She is approximately 15% higher and slightly farther toward image-right, revealing considerably more torso. The face remains recognizable and sharp, although the accepted head tilt appears slightly reduced."
            },
            {
              "label": "F29",
              "frame_index": 29,
              "src": "assets/media/img/100efdc9cdac274fb4d9-w420.webp",
              "src_hi": "assets/media/img/100efdc9cdac274fb4d9-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Too high",
              "raw_note": "She moves approximately 30% higher and noticeably toward image-right, producing a substantially different composition with much more lower coat visible. Her head is more upright, while the smile and recognizable facial features remain."
            },
            {
              "label": "F38",
              "frame_index": 38,
              "src": "assets/media/img/2f3359072710ca400a28-w420.webp",
              "src_hi": "assets/media/img/2f3359072710ca400a28-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Tight headroom",
              "raw_note": "She ends approximately 36% higher and considerably farther toward image-right, with limited headroom and newly visible lower clothing and a stone edge. The head tilt is reduced; the face remains clear, and the revealed clothing and lake reflections show no obvious deformation."
            }
          ],
          "refine_frames": [
            {
              "label": "F10",
              "frame_index": 10,
              "src": "assets/media/img/5386c0f954ea7ab090c7-w420.webp",
              "src_hi": "assets/media/img/5386c0f954ea7ab090c7-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Tiny shift",
              "raw_note": "A small upward shift reduces some overhead scenery; her size and horizontal position stay nearly the same."
            },
            {
              "label": "F12",
              "frame_index": 12,
              "src": "assets/media/img/22e76092d9fd661c13ed-w420.webp",
              "src_hi": "assets/media/img/22e76092d9fd661c13ed-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": true,
              "tag": "Slight lift",
              "raw_note": "She shifts farther upward, with less canopy and sky above her."
            },
            {
              "label": "F15",
              "frame_index": 15,
              "src": "assets/media/img/b2412f4e925e6cb4723e-w420.webp",
              "src_hi": "assets/media/img/b2412f4e925e6cb4723e-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": true,
              "tag": "Clear shift",
              "raw_note": "A clear upward shift reduces the overhead scenery while retaining comfortable headroom."
            },
            {
              "label": "F17",
              "frame_index": 17,
              "src": "assets/media/img/dde1b39f7452ec58930b-w420.webp",
              "src_hi": "assets/media/img/dde1b39f7452ec58930b-w720.webp",
              "chosen": true,
              "in_bracket": false,
              "is_new": true,
              "tag": "Balanced crop",
              "raw_note": "She moves upward by a moderate amount, reducing the canopy and sky while keeping her scale and horizontal placement."
            },
            {
              "label": "F19",
              "frame_index": 19,
              "src": "assets/media/img/7e0b2c00054088bf1cd8-w420.webp",
              "src_hi": "assets/media/img/7e0b2c00054088bf1cd8-w720.webp",
              "chosen": false,
              "in_bracket": false,
              "is_new": false,
              "tag": "Stronger shift",
              "raw_note": "The upward shift is strongest in this sheet, with substantially less space above her and more of the lower scene visible."
            }
          ],
          "video": "assets/media/vid/d08b770bd8f1aa144989.mp4",
          "retry_guidance": null
        },
        {
          "round": 4,
          "is_stop": true,
          "accepted": false,
          "outcome": "stop",
          "state_in": 3,
          "state_out": 3,
          "family": "stop",
          "adapter_label": "Action LoRA",
          "refined": false,
          "refine_bracket": null,
          "selected_label": "",
          "selected_frame_idx": null,
          "step_short": "Stop",
          "step_pill": "Voluntary stop",
          "badge": "Voluntary stop",
          "action_id": "",
          "action_chip": "Voluntary stop (deliver S3)",
          "planner_diag": "Vertical placement is balanced at F17 with the accepted head tilt and relaxed smile intact. All three edits are complete.",
          "checklist_state": [
            "done",
            "done",
            "done"
          ],
          "coarse_reason": "",
          "verdict_head": "Voluntary stop.",
          "verdict_body": "All three planned steps accepted; SimShoot stops voluntarily and delivers S3.",
          "coarse_frames": [],
          "refine_frames": [],
          "video": null,
          "retry_guidance": null
        }
      ],
      "final_summary": {
        "decision_badge": "Voluntary stop · 3/3 steps accepted",
        "decision_tone": "ok",
        "headline": "Reshoot complete — voluntary stop.",
        "rationale": "Round 3's refined vertical reframe at F17 trims excess overhead canopy and balances her placement beside the lake while preserving crisp facial identity, head tilt, and relaxed smile. In Round 4, with all three planned steps accepted, the Planner terminates voluntarily and delivers S3.",
        "checklist_state": [
          "done",
          "done",
          "done"
        ],
        "before_src": "assets/media/img/8d47990d1a2b5757e58d-w720.webp",
        "after_src": "assets/media/img/dde1b39f7452ec58930b-w720.webp",
        "final_label": "S3"
      }
    }
  ]
};
