<script lang="ts">
  import { m } from "./paraglide/messages.js";
  import { getWSContext } from "$lib/ws-context";

  const ws = getWSContext();
  const successMessages = [
    m["success.0"], m["success.1"], m["success.2"],
    m["success.3"], m["success.4"], m["success.5"]
  ];
  const code = $derived(ws.message?.successMesg);
  const successMessage = $derived(typeof code === "number" ? successMessages[code] : undefined);
</script>

<div class="flex flex-col gap-24 items-center text-center">
  <h1
    class="font-bold px-6 text-6xl tracking-tighter uppercase w-full"
    class:text-green-700={successMessage !== undefined}
  >
    {successMessage ? successMessage() : m.status_unknown()}
  </h1>
  <svg
    class:hidden={successMessage === undefined}
    width="360"
    height="360"
    viewBox="0 0 512 512"
    version="1.1"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:xlink="http://www.w3.org/1999/xlink"
    fill="#000000"
    ><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g
      id="SVGRepo_tracerCarrier"
      stroke-linecap="round"
      stroke-linejoin="round"
    ></g><g id="SVGRepo_iconCarrier">
      <title>success-filled</title>
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g class="fill-green-700" transform="translate(42.666667, 42.666667)">
          <path
            d="M213.333333,3.55271368e-14 C95.51296,3.55271368e-14 3.55271368e-14,95.51296 3.55271368e-14,213.333333 C3.55271368e-14,331.153707 95.51296,426.666667 213.333333,426.666667 C331.153707,426.666667 426.666667,331.153707 426.666667,213.333333 C426.666667,95.51296 331.153707,3.55271368e-14 213.333333,3.55271368e-14 Z M293.669333,137.114453 L323.835947,167.281067 L192,299.66912 L112.916693,220.585813 L143.083307,190.4192 L192,239.335893 L293.669333,137.114453 Z"
            id="Shape"
          >
          </path>
        </g>
      </g>
    </g></svg
  >
</div>
