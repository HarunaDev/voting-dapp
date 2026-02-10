import * as anchor from '@coral-xyz/anchor';
import { Program } from '@coral-xyz/anchor';
import { Keypair, PublicKey } from '@solana/web3.js';
import { expect } from "chai";
import { Voting } from '../target/types/voting'
import { BankrunProvider, startAnchor } from 'anchor-bankrun';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const IDL = require('../target/idl/voting.json');
const votingAddress = new PublicKey("F4jZpgbtTb6RWNWq6v35fUeiAsRJMrDczVPv9U23yXjB")
describe('Voting', () => {

    let context;
    let provider;
    let votingProgram: Program<Voting>;

    before(async () => {
        context = await startAnchor("", [{name: "voting", programId: votingAddress}], []);
        provider = new BankrunProvider(context);
        votingProgram = new Program<Voting>(
            IDL,
            provider,
        );

    })
    it('Initialize Poll ', async () => {
        await votingProgram.methods.initializePoll(
            new anchor.BN(1),
            "What is your favorite star wars movie",
            new anchor.BN(0),
            new anchor.BN(1721246480)
        ).rpc();

        const [pollAddress] = PublicKey.findProgramAddressSync([new anchor.BN(1).toArrayLike(Buffer, 'le', 8)], votingAddress,);

        const poll = await votingProgram.account.poll.fetch(pollAddress);
        console.log(poll);

        expect(poll.pollId.toNumber()).to.equal(1);
        expect(poll.description).to.equal("What is your favorite star wars movie");
        expect(poll.pollStart.toNumber()).to.be.lessThan(poll.pollEnd.toNumber());
    })

    it("initialize candidate", async() => {
        await votingProgram.methods.initializeCandidate(
            "Empire strikes back",
            new anchor.BN(1),
        ).rpc();
        await votingProgram.methods.initializeCandidate(
            "A new hope",
            new anchor.BN(1),
        ).rpc();
    });
    
    it("vote", async() => {

    });
})