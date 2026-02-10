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
    it('Initialize Poll ', async () => {
        const context = await startAnchor("", [{name: "voting", programId: votingAddress}], []);
        const provider = new BankrunProvider(context);

        const votingProgram = new Program<Voting>(
            IDL,
            provider,
        );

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
})